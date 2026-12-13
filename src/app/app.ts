import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Tasks } from './tasks/tasks';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  imports: [Tasks],
})
export class App {
  protected readonly title = signal('angular-services-deep-dive');
}
