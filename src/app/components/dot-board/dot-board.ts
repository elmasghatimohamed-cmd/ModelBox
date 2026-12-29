import { CurrencyPipe, LowerCasePipe } from '@angular/common';
import { Component, input, signal } from '@angular/core';
import { Model } from '../../models/model';
import { ContextSizePipe } from '../../pipes/context-size-pipe';
import { StatusLabelPipe } from '../../pipes/status-label-pipe';
import { DotNumber } from '../dot-number/dot-number';

@Component({
  selector: 'app-dot-board',
  imports: [ContextSizePipe, CurrencyPipe, DotNumber, LowerCasePipe, StatusLabelPipe],
  templateUrl: './dot-board.html',
  styleUrl: './dot-board.css',
})
export class DotBoard {
  readonly model = input.required<Model>();
  readonly note = input('');
  protected readonly metric = signal('output');

  protected readonly metrics = [
    { id: 'context', label: 'Contexte' },
    { id: 'input', label: 'Entrée' },
    { id: 'output', label: 'Sortie' },
  ];
}
