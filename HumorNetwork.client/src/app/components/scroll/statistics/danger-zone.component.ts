import { Component, computed, DestroyRef, ElementRef, inject, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import Modal from 'bootstrap/js/src/modal.js';
import { AlertService, MessageSeverity } from '../../../services/alert.service';
import { fadeInOut } from '../../../services/animations';
import { LogsService } from '../../../services/logs.service';
import { ML_CONFIG } from '../../../services/ml/ml-config';
import { ScrollPanelService } from '../../../services/scroll-panel.service';
import { isValidSmile } from '../../../utils/smile-score';
import { RunReactionService } from '../run-reaction.service';
import { StatisticsNavComponent } from './statistics-nav.component';

@Component({
  selector: 'app-danger-zone',
  imports: [RouterLink, StatisticsNavComponent],
  animations: [fadeInOut],
  templateUrl: './danger-zone.component.html',
  styleUrl: './danger-zone.component.scss'
})
export class DangerZoneComponent {
  protected readonly alerts = inject(AlertService);
  private readonly reactions = inject(RunReactionService);
  private readonly panel = inject(ScrollPanelService);
  protected readonly entries = inject(LogsService).entries;
  protected readonly measured = computed(() => this.entries().filter(entry => isValidSmile(entry.peakSmile)).length);
  protected readonly warmup = ML_CONFIG.warmup;
  protected readonly state = signal<'idle' | 'resetting' | 'done'>('idle');

  private readonly confirmation = viewChild.required<ElementRef<HTMLElement>>('confirmation');
  private readonly destroyRef = inject(DestroyRef);
  private modal?: Modal;
  private trigger?: HTMLElement;

  constructor() {
    this.destroyRef.onDestroy(() => {
      this.modal?.hide();
      this.modal?.dispose();
      this.modal = undefined;
    });
  }

  protected showConfirmation(event: Event): void {
    this.trigger = event.currentTarget as HTMLElement;
    this.modal ??= new Modal(this.confirmation().nativeElement);
    this.modal.show();
  }

  protected preventBusyDismissal(event: Event): void {
    if (this.state() === 'resetting' && !this.destroyRef.destroyed) event.preventDefault();
  }

  protected restoreFocus(title: HTMLElement): void {
    if (!this.destroyRef.destroyed) (this.state() === 'done' ? title : this.trigger)?.focus();
  }

  protected async confirm(): Promise<void> {
    if (this.state() === 'resetting') return;
    this.state.set('resetting');
    this.alerts.startLoadingMessage('Resetting model…');
    try {
      await this.reactions.resetModel();
    } catch (error) {
      this.state.set('idle');
      this.alerts.stopLoadingMessage();
      this.modal?.hide();
      this.alerts.showStickyMessage('Couldn’t reset your model', 'Your data is unchanged. Please try again.',
        MessageSeverity.error, error);
      return;
    }
    this.alerts.stopLoadingMessage();
    this.panel.resetStatisticsHint();
    this.state.set('done');
    this.modal?.hide();
  }
}
