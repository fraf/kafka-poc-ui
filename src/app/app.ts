import { Component, signal } from '@angular/core';
import { PersonComponent } from "./person/person.component";

@Component({
  selector: 'kp-root',
  imports: [PersonComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('kafka-poc-ui');
}
