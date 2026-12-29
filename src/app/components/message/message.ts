import { Component, input } from '@angular/core';
import { DotNumber } from '../dot-number/dot-number';

@Component({
  selector: 'app-message',
  imports: [DotNumber],
  templateUrl: './message.html',
  styleUrl: './message.css',
})
export class Message {
  readonly number = input.required<string>();
  readonly title = input.required<string>();
  readonly text = input.required<string>();
}
