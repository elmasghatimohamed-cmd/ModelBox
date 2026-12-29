import { Component, signal } from '@angular/core';
import { ModelRow } from '../../components/model-row/model-row';
import { MODELS } from '../../data/models';

@Component({
  selector: 'app-catalogue-page',
  imports: [ModelRow],
  templateUrl: './catalogue-page.html',
  styleUrl: './catalogue-page.css',
})
export class CataloguePage {
  protected readonly models = MODELS;
  protected readonly selectedIds = signal(['1', '8']);

  protected toggleCompare(id: string): void {
    this.selectedIds.update((ids) =>
      ids.includes(id) ? ids.filter((selectedId) => selectedId !== id) : [...ids, id],
    );
  }
}
