import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { fadeInOut } from '../../services/animations';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  animations: [fadeInOut],
  imports: [RouterLink]
})
export class HomeComponent {
}
