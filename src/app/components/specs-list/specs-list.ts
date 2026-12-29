import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { Model } from '../../models/model';
import { ContextSizePipe } from '../../pipes/context-size-pipe';
import { StatusLabelPipe } from '../../pipes/status-label-pipe';

@Component({
  selector: 'app-specs-list',
  imports: [ContextSizePipe, CurrencyPipe, DatePipe, StatusLabelPipe],
  templateUrl: './specs-list.html',
  styleUrl: './specs-list.css',
})
export class SpecsList {
  readonly model = input.required<Model>();
}
