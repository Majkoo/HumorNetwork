import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { LogsService } from '../../../services/logs.service';

@Component({
  selector: 'app-panel-logs-view',
  imports: [DatePipe, DecimalPipe],
  host: { class: 'd-block' },
  template: `
    @if (logs.entries().length === 0) {
      <p class="small text-white-50">Logi pojawią się po przejściu do następnego obrazka.</p>
    } @else {
      <ol class="list-unstyled m-0" aria-label="Historia reakcji">
        @for (entry of logs.entries(); track entry.id) {
          <li class="border-bottom border-secondary py-3">
            <div class="d-flex gap-2">
              <img class="rounded object-fit-cover flex-shrink-0" [src]="entry.imageUrl" alt=""
                   width="52" height="52" loading="lazy" />
              <div class="flex-grow-1 overflow-hidden">
                <div class="d-flex align-items-center justify-content-between gap-2">
                  <span class="fw-semibold text-truncate">Obraz #{{ entry.imageId }}</span>
                  <span class="badge text-bg-success flex-shrink-0"
                        [attr.aria-label]="entry.peakSmile === null ? 'Brak odczytu uśmiechu' : 'Szczyt uśmiechu: ' + entry.peakSmile">
                    {{ entry.peakSmile === null ? '—' : (entry.peakSmile | number:'1.2-2') }}
                  </span>
                </div>
                <div class="small text-white-50 text-truncate">
                  {{ entry.soundName || 'Bez dźwięku' }}
                  @if (entry.soundId !== null) { · #{{ entry.soundId }} }
                </div>
                <time class="small text-white-50" [attr.datetime]="entry.endedAt">
                  {{ entry.endedAt | date:'short' }}
                </time>
              </div>
            </div>
          </li>
        }
      </ol>
    }
  `
})
export class PanelLogsViewComponent {
  protected readonly logs = inject(LogsService);
}
