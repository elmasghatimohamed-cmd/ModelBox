import { CurrencyPipe } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Model } from '../../models/model';
import { ContextSizePipe } from '../../pipes/context-size-pipe';

@Component({
  selector: 'app-model-row',
  imports: [ContextSizePipe, CurrencyPipe, RouterLink],
  templateUrl: './model-row.html',
  styleUrl: './model-row.css',
})
export class ModelRow {
  readonly model = input.required<Model>();
  readonly selected = input(false);
  readonly compareToggle = output<string>();
}
