import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CameraPreviewComponent } from '../controls/camera-preview/camera-preview.component';

@Component({
  selector: 'app-setup',
  templateUrl: './setup.component.html',
  imports: [RouterLink, CameraPreviewComponent]
})
export class SetupComponent {
}
