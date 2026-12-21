import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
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
  styles: `
    :host { position: fixed; inset: 60px 0 0; overflow-y: auto; }
    .content { padding-inline: clamp(1.25rem, 3.5vw, 4rem); max-width: 76rem; margin: auto; }
    h1 { font-size: clamp(2.5rem, 4.5vw, 4.5rem); font-weight: 750; line-height: 1.05; letter-spacing: -.035em; }
    @media (min-width: 1001px) {
      :host { right: var(--scroll-sidebar-width); }
      aside { position: fixed; inset: 0 0 0 auto; width: var(--scroll-sidebar-width); overflow-y: auto; }
    }
    dialog { width: min(28rem, calc(100% - 2rem)); }
    dialog::backdrop { background: rgb(0 0 0 / 45%); }
  `
})
export class DangerZoneComponent {
  protected readonly alerts = inject(AlertService);
  private readonly reactions = inject(RunReactionService);
  private readonly panel = inject(ScrollPanelService);
  protected readonly entries = inject(LogsService).entries;
  protected readonly measured = computed(() => this.entries().filter(entry => isValidSmile(entry.peakSmile)).length);
  protected readonly warmup = ML_CONFIG.warmup;
  protected readonly state = signal<'idle' | 'resetting' | 'done'>('idle');

  protected async confirm(dialog: HTMLDialogElement): Promise<void> {
    if (this.state() === 'resetting') return;
    this.state.set('resetting');
    this.alerts.startLoadingMessage('Resetting model…');
    try {
      await this.reactions.resetModel();
    } catch (error) {
      this.state.set('idle');
      this.alerts.stopLoadingMessage();
      dialog.close();
      this.alerts.showStickyMessage('Couldn’t reset your model', 'Your data is unchanged. Please try again.',
        MessageSeverity.error, error);
      return;
    }
    this.alerts.stopLoadingMessage();
    this.panel.resetStatisticsHint();
    dialog.close();
    this.state.set('done');
  }
}
