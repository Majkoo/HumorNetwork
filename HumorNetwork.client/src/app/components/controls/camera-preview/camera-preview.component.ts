import { Component, ElementRef, inject, input, NgZone, OnDestroy, output, signal, viewChild } from '@angular/core';
import type { FaceLandmarker, NormalizedLandmark } from '@mediapipe/tasks-vision';
import { FaceContoursOverlayComponent } from '../face-contours-overlay/face-contours-overlay.component';
import { SmileScoreOverlayComponent } from '../smile-score-overlay/smile-score-overlay.component';
import { FaceModelService } from '../../../services/face-model.service';
import { SmileStateService } from '../../../services/smile-state.service';
import { ScrollSettingsService } from '../../../services/scroll-settings.service';

const wasmUrl = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.4.0/wasm';

const setupTimeoutMs = { access: 30_000, video: 15_000, model: 60_000 };
type SetupStage = keyof typeof setupTimeoutMs;

@Component({
  selector: 'app-camera-preview',
  templateUrl: './camera-preview.component.html',
  styleUrl: './camera-preview.component.scss',
  imports: [FaceContoursOverlayComponent, SmileScoreOverlayComponent]
})
export class CameraPreviewComponent implements OnDestroy {
  readonly setup = input(false);
  readonly failed = output<void>();
  private readonly model = inject(FaceModelService);
  private readonly zone = inject(NgZone);
  private readonly smileState = inject(SmileStateService);
  protected readonly settingsService = inject(ScrollSettingsService);
  private readonly video = viewChild.required<ElementRef<HTMLVideoElement>>('cameraVideo');
  private stream: MediaStream | null = null;
  private requestId = 0;
  private landmarker: FaceLandmarker | null = null;
  private animationFrameId: number | null = null;
  private lastVideoTime = -1;
  private lastInferenceTime = 0;

  private timeout?: ReturnType<typeof setTimeout>;
  readonly stage = signal<SetupStage | 'idle' | 'ready'>('idle');
  readonly permissionGranted = signal(false);
  get isActive(): boolean { return this.stage() === 'model' || this.stage() === 'ready'; }
  get isStarting(): boolean { return this.stage() === 'access' || this.stage() === 'video'; }
  errorMessage = '';
  smileLeft: number | null = null;
  smileRight: number | null = null;
  faceLandmarks: NormalizedLandmark[] | null = null;
  videoWidth = 0;
  videoHeight = 0;

  async startCamera(): Promise<void> {
    if (this.isStarting || this.isActive) return;

    if (!navigator.mediaDevices?.getUserMedia) {
      this.fail('Open this page over HTTPS or localhost in a browser that supports camera access.');
      return;
    }

    const requestId = ++this.requestId;
    this.permissionGranted.set(false);
    this.beginStage('access');
    this.errorMessage = '';

    try {
      // Request directly from the click. A permission query is only a hint and may be unsupported.
      const request = navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      void this.checkPermission(requestId);
      const stream = await request;
      if (requestId !== this.requestId) {
        stream.getTracks().forEach(track => track.stop());
        return;
      }

      this.stream = stream;
      this.beginStage('video');
      stream.getVideoTracks()[0]?.addEventListener('ended', () => {
        if (requestId === this.requestId) this.fail('Camera disconnected. Reconnect it or check site permissions.');
      }, { once: true });
      const video = this.video().nativeElement;
      video.muted = true;
      video.srcObject = stream;
      await video.play();

      if (requestId === this.requestId) {
        this.beginStage('model');
        void this.initializeDetection(requestId);
      }
    } catch (error) {
      if (requestId !== this.requestId) return;

      const name = error instanceof DOMException ? error.name : '';
      this.fail(name === 'NotAllowedError'
        ? 'Camera blocked. Allow Camera in the site controls next to the address bar and in system privacy settings.'
        : name === 'NotFoundError'
          ? 'No camera found on this device.'
          : 'Can’t start the camera. Close other apps using it and check your system camera settings.');
    }
  }

  private async checkPermission(requestId: number): Promise<void> {
    try {
      const permission = await navigator.permissions.query({ name: 'camera' as PermissionName });
      if (requestId === this.requestId && this.stage() === 'access') {
        this.permissionGranted.set(permission.state === 'granted');
      }
    } catch {
      // getUserMedia still works in browsers without camera permission queries.
    }
  }

  private beginStage(stage: SetupStage): void {
    clearTimeout(this.timeout);
    this.stage.set(stage);
    this.timeout = setTimeout(() => {
      if (stage === 'model') {
        this.fail('Smile detection timed out. Check your connection and allow downloads from jsDelivr and Google Storage.');
      } else if (stage === 'video' || this.permissionGranted()) {
        this.fail('Camera access is allowed, but video did not start. Close other camera apps and check your system camera settings.');
      } else {
        this.fail('No camera response. Check the camera icon or site controls next to the address bar and allow Camera.');
      }
    }, setupTimeoutMs[stage]);
  }

  private fail(message: string): void {
    this.stopCamera();
    this.errorMessage = message;
    this.failed.emit();
  }

  stopCamera(): void {
    // getUserMedia cannot be cancelled. Invalidate its result and stop any late stream.
    this.requestId++;
    clearTimeout(this.timeout);
    this.stopDetection();
    this.releaseCamera();
    this.stage.set('idle');
    this.errorMessage = '';
  }

  ngOnDestroy(): void {
    this.stopCamera();
  }

  private releaseCamera(): void {
    this.stream?.getTracks().forEach(track => track.stop());
    this.stream = null;
    this.video().nativeElement.srcObject = null;
  }

  private async initializeDetection(requestId: number): Promise<void> {
    try {
      const { FaceLandmarker, FilesetResolver } = await import('@mediapipe/tasks-vision');
      if (requestId !== this.requestId) return;

      const [vision, modelAssetBuffer] = await Promise.all([
        FilesetResolver.forVisionTasks(wasmUrl), this.model.load()
      ]);
      if (requestId !== this.requestId) return;

      const landmarker = await FaceLandmarker.createFromOptions(vision, {
        baseOptions: { modelAssetBuffer },
        runningMode: 'VIDEO',
        numFaces: 1,
        outputFaceBlendshapes: true
      });
      if (requestId !== this.requestId) {
        landmarker.close();
        return;
      }

      this.landmarker = landmarker;
      this.zone.runOutsideAngular(() => this.detectFrame());
    } catch {
      if (requestId === this.requestId) {
        this.fail('Couldn’t load smile detection. Check your connection and allow downloads from jsDelivr and Google Storage.');
      }
    }
  }

  private detectFrame = (): void => {
    if (!this.isActive || !this.landmarker) return;

    const video = this.video().nativeElement;
    const now = performance.now();
    if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA &&
        video.currentTime !== this.lastVideoTime && now - this.lastInferenceTime >= 100) {
      this.lastVideoTime = video.currentTime;
      this.lastInferenceTime = now;

      try {
        const result = this.landmarker.detectForVideo(video, now);
        const categories = result.faceBlendshapes[0]?.categories;
        this.zone.run(() => {
          if (this.stage() === 'model') {
            clearTimeout(this.timeout);
            this.stage.set('ready');
          }
          this.faceLandmarks = result.faceLandmarks[0] ?? null;
          this.videoWidth = video.videoWidth;
          this.videoHeight = video.videoHeight;
          this.smileLeft = categories?.find(category => category.categoryName === 'mouthSmileLeft')?.score ?? null;
          this.smileRight = categories?.find(category => category.categoryName === 'mouthSmileRight')?.score ?? null;
          this.smileState.update(this.smileLeft, this.smileRight);
        });
      } catch {
        this.zone.run(() => this.fail('Couldn’t analyze the camera feed. Try restarting the camera.'));
        return;
      }
    }

    this.animationFrameId = requestAnimationFrame(this.detectFrame);
  };

  private stopDetection(): void {
    if (this.animationFrameId !== null) cancelAnimationFrame(this.animationFrameId);
    this.animationFrameId = null;
    this.landmarker?.close();
    this.landmarker = null;
    this.lastVideoTime = -1;
    this.lastInferenceTime = 0;
    this.smileLeft = null;
    this.smileRight = null;
    this.smileState.clear();
    this.faceLandmarks = null;
    this.videoWidth = 0;
    this.videoHeight = 0;
  }
}
