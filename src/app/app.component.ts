import { Component } from '@angular/core';
import { registrarIconos } from './icons';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  constructor() {
    registrarIconos();
  }
}
