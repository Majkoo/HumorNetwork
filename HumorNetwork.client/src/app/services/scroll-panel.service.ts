import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ScrollPanelService {
  private readonly expanded = signal(true);
  readonly open = this.expanded.asReadonly();

  toggle(): void {
    this.expanded.update(open => !open);
  }
}
