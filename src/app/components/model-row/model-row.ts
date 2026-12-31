import { CurrencyPipe } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Model } from '../../models/model';
import { CompareButton } from '../compare-button/compare-button';
import { ContextSizePipe } from '../../pipes/context-size-pipe';
import { StatusLabelPipe } from '../../pipes/status-label-pipe';

@Component({
  selector: 'app-model-row',
  imports: [CompareButton, ContextSizePipe, CurrencyPipe, RouterLink, StatusLabelPipe],
  templateUrl: './model-row.html',
  styleUrl: './model-row.css',
})
export class ModelRow {
  readonly model = input.required<Model>();
  readonly selected = input(false);
  readonly selectionFull = input(false);
  readonly active = input(false);
  readonly compareToggle = output<string>();
}
