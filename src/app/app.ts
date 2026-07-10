import { Component, signal } from '@angular/core';
import { PersonComponent } from "./person/person.component";
import { ButtonDemo } from "./common/primeng-button-demo";

@Component({
  selector: 'kp-root',
  imports: [PersonComponent, ButtonDemo],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('kafka-poc-ui');
}
