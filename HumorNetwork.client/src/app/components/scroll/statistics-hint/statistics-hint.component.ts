import { Component, ElementRef, HostListener, inject, input, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { ScrollPanelService } from '../../../services/scroll-panel.service';

@Component({
  selector: 'app-statistics-hint',
  imports: [RouterLink, TranslateModule],
  templateUrl: './statistics-hint.component.html',
  styleUrl: './statistics-hint.component.scss'
})
export class StatisticsHintComponent implements OnDestroy {
  readonly anchor = input.required<HTMLAnchorElement>();
  private readonly panel = inject(ScrollPanelService);
  private readonly host = inject(ElementRef<HTMLElement>).nativeElement;

  @HostListener('document:keydown.escape')
  protected dismiss(click?: MouseEvent): void {
    if (this.panel.mobile() && this.panel.open()) return;
    if (!click?.detail && this.host.contains(this.host.ownerDocument.activeElement)) {
      this.anchor().focus({ preventScroll: true });
    }
    this.panel.dismissStatisticsHint();
  }

  ngOnDestroy(): void {
    // Following either statistics link or leaving Scroll also consumes the hint.
    this.panel.dismissStatisticsHint();
  }
}
