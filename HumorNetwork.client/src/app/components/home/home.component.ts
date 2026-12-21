import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { fadeInOut } from '../../services/animations';
import { MAX_SMILE, ML_CONFIG } from '../../services/ml/ml-config';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  animations: [fadeInOut],
  imports: [RouterLink]
})
export class HomeComponent {
  protected readonly warmup = ML_CONFIG.warmup;
  protected readonly maxSmile = MAX_SMILE;
  protected readonly smile = signal(4);
  protected readonly mouth = computed(() => {
    const lift = this.smile() * 4;
    return `M178 ${170 - lift} Q220 ${170 + lift * 2} 262 ${170 - lift}`;
  });
}
