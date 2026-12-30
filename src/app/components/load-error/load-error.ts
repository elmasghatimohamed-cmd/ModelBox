import { Component, output } from '@angular/core';
import { Message } from '../message/message';

@Component({
  selector: 'app-load-error',
  imports: [Message],
  templateUrl: './load-error.html',
})
export class LoadError {
  readonly retry = output<void>();
}
