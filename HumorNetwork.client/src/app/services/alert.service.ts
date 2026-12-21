// ---------------------------------------
// Email: quickapp@ebenmonney.com
// Templates: www.ebenmonney.com/templates
// (c) 2024 www.ebenmonney.com/mit-license
// ---------------------------------------

import { Injectable, signal } from '@angular/core';

export enum MessageSeverity { wait, error }

@Injectable({ providedIn: 'root' })
export class AlertService {
  private readonly current = signal<{ summary: string; detail: string; severity: MessageSeverity } | null>(null);
  readonly message = this.current.asReadonly();

  startLoadingMessage(summary: string): void {
    this.current.set({ summary, detail: '', severity: MessageSeverity.wait });
  }

  stopLoadingMessage(): void {
    if (this.current()?.severity === MessageSeverity.wait) this.dismiss();
  }

  showStickyMessage(summary: string, detail: string, severity: MessageSeverity, error?: unknown): void {
    if (error) console.error(summary, error);
    this.current.set({ summary, detail, severity });
  }

  dismiss(): void {
    this.current.set(null);
  }
}
