import { Injectable } from '@angular/core';

const modelUrl = 'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task';

@Injectable({ providedIn: 'root' })
export class FaceModelService {
  private download?: Promise<Uint8Array>;

  // Share the in-flight request across setup, Feed and detector restarts.
  load(): Promise<Uint8Array> {
    return this.download ??= this.fetchModel().catch(error => {
      this.download = undefined;
      throw error;
    });
  }

  private async fetchModel(): Promise<Uint8Array> {
    const response = await fetch(modelUrl, { signal: AbortSignal.timeout(60_000) });
    if (!response.ok) throw new Error(`Face model download failed (${response.status})`);
    return new Uint8Array(await response.arrayBuffer());
  }
}
