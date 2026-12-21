import { DOCUMENT, Location } from '@angular/common';
import { Component, DestroyRef, inject, input, linkedSignal } from '@angular/core';
import { Router } from '@angular/router';
import { ContentId } from '../../../models/content.model';

// Keep the shareable URL independent of the sender's ranking, history and model.
interface PairLink {
  readonly image: { readonly id: ContentId };
  readonly sound: { readonly id: ContentId };
}

export function pairRoute(pair: PairLink) {
  return ['/pair', pair.image.id, pair.sound.id];
}

@Component({
  selector: 'app-copy-pair-link',
  template: `
    <button class="btn btn-pair rounded-pill d-inline-flex align-items-center justify-content-center gap-2 text-nowrap" type="button" (click)="copy()" [class.compact]="compact()" title="Copy link" aria-label="Copy link">
      <i class="fa" [class.fa-link]="!copied()" [class.fa-check]="copied()" aria-hidden="true"></i>
      @if (!compact()) { {{ copied() ? 'Copied!' : 'Copy link' }} }
    </button>
    <span role="status" class="visually-hidden">{{ copied() ? 'Link copied' : '' }}</span>
  `,
  styleUrl: './copy-pair-link.component.scss'
})
export class CopyPairLinkComponent {
  readonly pair = input.required<PairLink>();
  readonly compact = input(false);
  protected readonly copied = linkedSignal({ source: this.pair, computation: () => false });
  private readonly router = inject(Router);
  private readonly location = inject(Location);
  private readonly document = inject(DOCUMENT);
  private timer?: number;

  constructor() {
    inject(DestroyRef).onDestroy(() => window.clearTimeout(this.timer));
  }

  protected async copy(): Promise<void> {
    const path = this.router.serializeUrl(this.router.createUrlTree(pairRoute(this.pair())));
    const url = new URL(this.location.prepareExternalUrl(path), this.document.baseURI).href;
    try {
      await navigator.clipboard.writeText(url);
      this.copied.set(true);
      window.clearTimeout(this.timer);
      this.timer = window.setTimeout(() => this.copied.set(false), 2000);
    } catch {
      window.prompt('Copy this link', url);
    }
  }
}
