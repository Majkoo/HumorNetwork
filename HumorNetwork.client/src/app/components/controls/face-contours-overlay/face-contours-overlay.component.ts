import { AfterViewInit, Component, ElementRef, input, OnDestroy, viewChild, effect } from '@angular/core';
import { FaceLandmarker, type NormalizedLandmark } from '@mediapipe/tasks-vision';

@Component({
  selector: 'app-face-contours-overlay',
  template: '<canvas class="d-block w-100 h-100" #overlay aria-hidden="true"></canvas>',
  styleUrl: './face-contours-overlay.component.scss'
})
export class FaceContoursOverlayComponent implements AfterViewInit, OnDestroy {
  readonly visible = input(true);
  readonly landmarks = input<NormalizedLandmark[] | null>(null);
  readonly videoWidth = input(0);
  readonly videoHeight = input(0);
  readonly mirrored = input(true);

  private readonly canvas = viewChild<ElementRef<HTMLCanvasElement>>('overlay');
  private frameColor = '';
  private lipColor = '';
  private resizeObserver?: ResizeObserver;

  constructor() {
    effect(() => {
      this.visible();
      this.landmarks();
      this.videoWidth();
      this.videoHeight();
      this.mirrored();
      this.draw();
    });
  }

  ngAfterViewInit(): void {
    const theme = getComputedStyle(this.canvas()!.nativeElement);
    this.frameColor = theme.getPropertyValue('--face-outline').trim();
    this.lipColor = theme.getPropertyValue('--lip-outline').trim();
    this.resizeObserver = new ResizeObserver(() => this.draw());
    this.resizeObserver.observe(this.canvas()!.nativeElement);
    this.draw();
  }

  ngOnDestroy(): void {
    this.resizeObserver?.disconnect();
  }

  private draw(): void {
    const canvas = this.canvas()?.nativeElement;
    if (!canvas) return;

    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height) return;

    const pixelRatio = window.devicePixelRatio || 1;
    const backingWidth = Math.round(width * pixelRatio);
    const backingHeight = Math.round(height * pixelRatio);
    if (canvas.width !== backingWidth || canvas.height !== backingHeight) {
      canvas.width = backingWidth;
      canvas.height = backingHeight;
    }

    const context = canvas.getContext('2d');
    if (!context) return;
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    context.clearRect(0, 0, width, height);

    const points = this.landmarks();
    const videoWidth = this.videoWidth();
    const videoHeight = this.videoHeight();
    if (!this.visible() || !points?.length || !videoWidth || !videoHeight) return;

    const scale = Math.max(width / videoWidth, height / videoHeight);
    const offsetX = (width - videoWidth * scale) / 2;
    const offsetY = (height - videoHeight * scale) / 2;
    const position = (point: NormalizedLandmark) => ({
      x: offsetX + point.x * videoWidth * scale,
      y: offsetY + point.y * videoHeight * scale
    });

    const xValues = points.map(point => position(point).x);
    const yValues = points.map(point => position(point).y);
    const minX = Math.min(...xValues);
    const maxX = Math.max(...xValues);
    const minY = Math.min(...yValues);
    const maxY = Math.max(...yValues);

    context.save();
    if (this.mirrored()) {
      context.translate(width, 0);
      context.scale(-1, 1);
    }

    context.strokeStyle = this.frameColor;
    context.lineWidth = 2;
    context.strokeRect(minX, minY, maxX - minX, maxY - minY);

    context.strokeStyle = this.lipColor;
    context.lineWidth = 2.5;
    for (const connection of FaceLandmarker.FACE_LANDMARKS_LIPS) {
      const start = points[connection.start];
      const end = points[connection.end];
      if (!start || !end) continue;
      const from = position(start);
      const to = position(end);
      context.beginPath();
      context.moveTo(from.x, from.y);
      context.lineTo(to.x, to.y);
      context.stroke();
    }
    context.restore();
  }
}
