import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-compare-button',
  templateUrl: './compare-button.html',
  styleUrl: './compare-button.css',
})
export class CompareButton {
  readonly modelName = input.required<string>();
  readonly selected = input(false);
  readonly selectionFull = input(false);
  readonly compareToggle = output<void>();
}
