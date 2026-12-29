import { Component, signal } from '@angular/core';
import { DotBoard } from '../../components/dot-board/dot-board';
import { Filters } from '../../components/filters/filters';
import { ModelRow } from '../../components/model-row/model-row';
import { MODELS } from '../../data/models';
import { PROVIDERS } from '../../data/providers';

@Component({
  selector: 'app-catalogue-page',
  imports: [DotBoard, Filters, ModelRow],
  templateUrl: './catalogue-page.html',
  styleUrl: './catalogue-page.css',
})
export class CataloguePage {
  protected readonly models = MODELS;
  protected readonly providers = PROVIDERS;
  protected readonly activeModel = signal(MODELS[0]);
  protected readonly selectedIds = signal(['1', '8']);

  protected toggleCompare(id: string): void {
    this.selectedIds.update((ids) =>
      ids.includes(id) ? ids.filter((selectedId) => selectedId !== id) : [...ids, id],
    );
  }
}
