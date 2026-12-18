import { HttpClient } from '@angular/common/http';
import { Component, DestroyRef, HostListener, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { environment } from '../../../environments/environment';

interface PinterestImage {
  id: number | string;
  'vendor-url'?: string;
  'img-url': string;
}

@Component({
  selector: 'app-scroll-run',
  templateUrl: './scroll-run.component.html',
  styleUrl: './scroll-run.component.scss'
})
export class ScrollRunComponent implements OnInit {
  private readonly http = inject(HttpClient);
  private readonly destroyRef = inject(DestroyRef);
  private images: PinterestImage[] = [];
  private remainingImages: PinterestImage[] = [];

  readonly currentImage = signal<PinterestImage | null>(null);
  readonly loading = signal(true);
  readonly imageLoading = signal(false);
  readonly error = signal<string | null>(null);

  ngOnInit(): void {
    this.http.get<PinterestImage[]>(`${environment.cdnUrl}/images.json`).pipe(
      takeUntilDestroyed(this.destroyRef)
    ).subscribe({
      next: images => {
        this.images = images.map(image => ({
          ...image,
          'img-url': new URL(image['img-url'], environment.cdnUrl).href
        }));
        this.loading.set(false);
        if (this.images.length === 0) {
          this.error.set('Brak obrazów do wyświetlenia.');
          return;
        }
        this.next();
      },
      error: () => {
        this.loading.set(false);
        this.error.set('Nie udało się wczytać listy obrazów.');
      }
    });
  }

  next(): void {
    if (this.images.length === 0) return;

    if (this.remainingImages.length === 0) {
      this.remainingImages = [...this.images];
      for (let index = this.remainingImages.length - 1; index > 0; index--) {
        const randomIndex = Math.floor(Math.random() * (index + 1));
        [this.remainingImages[index], this.remainingImages[randomIndex]] =
          [this.remainingImages[randomIndex], this.remainingImages[index]];
      }
    }

    this.currentImage.set(this.remainingImages.pop() ?? null);
    this.imageLoading.set(true);
    this.error.set(null);
  }

  @HostListener('document:keydown', ['$event'])
  onKeyDown(event: KeyboardEvent): void {
    if (event.code !== 'Space' || event.repeat || !this.currentImage() ||
        event.altKey || event.ctrlKey || event.metaKey) return;

    const target = event.target;
    if (target instanceof HTMLElement &&
        target.closest('button, input, textarea, select, a, [contenteditable], [role="button"]')) return;

    event.preventDefault();
    this.next();
  }

  onImageLoad(): void {
    this.imageLoading.set(false);
  }

  onImageError(): void {
    this.imageLoading.set(false);
    this.error.set('Nie udało się załadować obrazu. Spróbuj następnego.');
  }
}
