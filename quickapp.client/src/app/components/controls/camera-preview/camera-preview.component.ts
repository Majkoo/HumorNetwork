import { Component, ElementRef, OnDestroy, viewChild } from '@angular/core';

@Component({
  selector: 'app-camera-preview',
  templateUrl: './camera-preview.component.html',
  styleUrl: './camera-preview.component.scss'
})
export class CameraPreviewComponent implements OnDestroy {
  private readonly video = viewChild.required<ElementRef<HTMLVideoElement>>('cameraVideo');
  private stream: MediaStream | null = null;
  private requestId = 0;

  isStarting = false;
  isActive = false;
  errorMessage = '';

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

      if (requestId === this.requestId) this.isActive = true;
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
}
