import { Component, signal } from '@angular/core';
import { DotBoard } from '../../components/dot-board/dot-board';
import { DotNumber } from '../../components/dot-number/dot-number';
import { Filters } from '../../components/filters/filters';
import { Message } from '../../components/message/message';
import { ModelRow } from '../../components/model-row/model-row';
import { MODELS } from '../../data/models';
import { PROVIDERS } from '../../data/providers';

@Component({
  selector: 'app-catalogue-page',
  imports: [DotBoard, DotNumber, Filters, Message, ModelRow],
  templateUrl: './catalogue-page.html',
  styleUrl: './catalogue-page.css',
})
export class CataloguePage {
  protected readonly models = signal(MODELS);
  protected readonly loadError = signal(false);
  protected readonly providers = PROVIDERS;
  protected readonly activeModel = signal(MODELS[0]);
  protected readonly selectedIds = signal(['1', '8']);

  protected toggleCompare(id: string): void {
    this.selectedIds.update((ids) =>
      ids.includes(id) ? ids.filter((selectedId) => selectedId !== id) : [...ids, id],
    );
  }
}
