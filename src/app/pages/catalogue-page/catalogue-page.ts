import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { forkJoin } from 'rxjs';
import { DotBoard } from '../../components/dot-board/dot-board';
import { DotNumber } from '../../components/dot-number/dot-number';
import { Filters } from '../../components/filters/filters';
import { LoadError } from '../../components/load-error/load-error';
import { Message } from '../../components/message/message';
import { ModelRow } from '../../components/model-row/model-row';
import { Model } from '../../models/model';
import { Provider } from '../../models/provider';
import { ModelService } from '../../services/model-service';
import { SelectionService } from '../../services/selection-service';

@Component({
  selector: 'app-catalogue-page',
  imports: [DotBoard, DotNumber, Filters, LoadError, Message, ModelRow],
  templateUrl: './catalogue-page.html',
  styleUrl: './catalogue-page.css',
})
export class CataloguePage implements OnInit {
  private readonly modelService = inject(ModelService);
  private readonly selectionService = inject(SelectionService);

  protected readonly models = signal<Model[]>([]);
  protected readonly providers = signal<Provider[]>([]);
  protected readonly provider = signal('');
  protected readonly search = signal('');
  protected readonly loading = signal(true);
  protected readonly loadError = signal(false);
  protected readonly selectedIds = this.selectionService.selectedIds;
  protected readonly selectionFull = this.selectionService.isFull;
  protected readonly activeId = signal('');
  protected readonly filteredModels = computed(() => {
    const provider = this.provider();
    const search = this.search().trim().toLowerCase();

    return this.models().filter(
      (model) =>
        (provider === '' || model.provider === provider) &&
        (model.name.toLowerCase().includes(search) ||
          model.provider.toLowerCase().includes(search)),
    );
  });
  protected readonly activeModel = computed(
    () =>
      this.filteredModels().find((model) => model.id === this.activeId()) ??
      this.filteredModels().at(0),
  );

  ngOnInit(): void {
    this.load();
  }

  protected load(): void {
    this.loading.set(true);
    this.loadError.set(false);

    forkJoin({
      models: this.modelService.getModels(),
      providers: this.modelService.getProviders(),
    }).subscribe({
      next: ({ models, providers }) => {
        this.models.set(models);
        this.providers.set(providers);
        this.loading.set(false);
      },
      error: () => {
        this.loadError.set(true);
        this.loading.set(false);
      },
    });
  }

  protected clearFilters(): void {
    this.provider.set('');
    this.search.set('');
  }

  protected toggleCompare(id: string): void {
    this.selectionService.toggle(id);
  }
}
