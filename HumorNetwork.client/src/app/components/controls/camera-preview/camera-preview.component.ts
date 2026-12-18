import { Component, ElementRef, inject, NgZone, OnDestroy, viewChild } from '@angular/core';
import type { FaceLandmarker, NormalizedLandmark } from '@mediapipe/tasks-vision';
import { FaceContoursOverlayComponent } from '../face-contours-overlay/face-contours-overlay.component';
import { SmileScoreOverlayComponent } from '../smile-score-overlay/smile-score-overlay.component';
import { SmileStateService } from '../../../services/smile-state.service';

const wasmUrl = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.4.0/wasm';
const modelUrl = 'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task';

@Component({
  selector: 'app-camera-preview',
  templateUrl: './camera-preview.component.html',
  styleUrl: './camera-preview.component.scss',
  imports: [FaceContoursOverlayComponent, SmileScoreOverlayComponent]
})
export class CameraPreviewComponent implements OnDestroy {
  private readonly zone = inject(NgZone);
  private readonly smileState = inject(SmileStateService);
  private readonly video = viewChild.required<ElementRef<HTMLVideoElement>>('cameraVideo');
  private stream: MediaStream | null = null;
  private requestId = 0;
  private landmarker: FaceLandmarker | null = null;
  private animationFrameId: number | null = null;
  private lastVideoTime = -1;
  private lastInferenceTime = 0;

  isStarting = false;
  isActive = false;
  errorMessage = '';
  settingsOpen = false;
  mirrorPreview = true;
  showPreview = true;
  showFaceContours = true;
  showSmileScore = true;
  isLoadingModel = false;
  analysisError = '';
  smileLeft: number | null = null;
  smileRight: number | null = null;
  faceLandmarks: NormalizedLandmark[] | null = null;
  videoWidth = 0;
  videoHeight = 0;

  togglePreview(): void {
    this.showPreview = !this.showPreview;
    if (!this.showPreview) this.settingsOpen = false;
  }

  async startCamera(): Promise<void> {
    if (this.isStarting || this.isActive) return;

    if (!navigator.mediaDevices?.getUserMedia) {
      this.errorMessage = 'Kamera wymaga obsługiwanej przeglądarki i połączenia HTTPS.';
      return;
    }

    const requestId = ++this.requestId;
    this.isStarting = true;
    this.errorMessage = '';

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      if (requestId !== this.requestId) {
        stream.getTracks().forEach(track => track.stop());
        return;
      }

      this.stream = stream;
      const video = this.video().nativeElement;
      video.srcObject = stream;
      await video.play();

      if (requestId === this.requestId) {
        this.isActive = true;
        void this.initializeDetection(requestId);
      }
    } catch (error) {
      if (requestId !== this.requestId) return;

      this.releaseCamera();
      const name = error instanceof DOMException ? error.name : '';
      this.errorMessage = name === 'NotAllowedError'
        ? 'Dostęp do kamery został zablokowany. Zezwól na dostęp w ustawieniach przeglądarki.'
        : name === 'NotFoundError'
          ? 'Nie znaleziono kamery na tym urządzeniu.'
          : 'Nie udało się uruchomić kamery. Sprawdź, czy nie używa jej inna aplikacja.';
    } finally {
      if (requestId === this.requestId) this.isStarting = false;
    }
  }

  stopCamera(): void {
    this.requestId++;
    this.stopDetection();
    this.releaseCamera();
    this.isStarting = false;
    this.isActive = false;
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
    this.isLoadingModel = true;
    this.analysisError = '';

    try {
      const { FaceLandmarker, FilesetResolver } = await import('@mediapipe/tasks-vision');
      if (requestId !== this.requestId) return;

      const vision = await FilesetResolver.forVisionTasks(wasmUrl);
      if (requestId !== this.requestId) return;

      const landmarker = await FaceLandmarker.createFromOptions(vision, {
        baseOptions: { modelAssetPath: modelUrl },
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
        this.analysisError = 'Nie udało się załadować modelu MediaPipe.';
      }
    } finally {
      if (requestId === this.requestId) this.isLoadingModel = false;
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
          this.faceLandmarks = result.faceLandmarks[0] ?? null;
          this.videoWidth = video.videoWidth;
          this.videoHeight = video.videoHeight;
          this.smileLeft = categories?.find(category => category.categoryName === 'mouthSmileLeft')?.score ?? null;
          this.smileRight = categories?.find(category => category.categoryName === 'mouthSmileRight')?.score ?? null;
          this.smileState.update(this.smileLeft, this.smileRight);
        });
      } catch {
        this.zone.run(() => {
          this.stopDetection();
          this.analysisError = 'Nie udało się analizować obrazu z kamery.';
        });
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
    this.isLoadingModel = false;
    this.analysisError = '';
  }
}
