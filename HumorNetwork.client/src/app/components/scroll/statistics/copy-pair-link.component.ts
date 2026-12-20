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
    <button type="button" (click)="copy()" [class.compact]="compact()" title="Copy link" aria-label="Copy link">
      <i class="fa" [class.fa-link]="!copied()" [class.fa-check]="copied()" aria-hidden="true"></i>
      @if (!compact()) { {{ copied() ? 'Copied!' : 'Copy link' }} }
    </button>
    <span role="status" class="visually-hidden">{{ copied() ? 'Link copied' : '' }}</span>
  `,
  styles: `
    :host { display: inline-flex; }
    button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: .55rem;
      min-height: 44px;
      padding: .5rem 1.1rem;
      border: 2px solid currentColor;
      border-radius: 2rem;
      color: var(--copy-color, var(--bs-dark));
      background: transparent;
      font-weight: 650;
      white-space: nowrap;
    }
    .compact { width: 44px; padding: 0; font-size: 1.2rem; }
    button:hover { background: #e6e1f4; color: var(--bs-dark); }
    button:focus-visible { outline: 3px solid #7666d6; outline-offset: 3px; }
    @media (max-width: 380px) { button { padding-inline: .75rem; } }
  `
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
