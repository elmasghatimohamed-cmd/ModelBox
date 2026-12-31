import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CompareCard } from '../../components/compare-card/compare-card';
import { LoadError } from '../../components/load-error/load-error';
import { Message } from '../../components/message/message';
import { Model } from '../../models/model';
import { ModelService } from '../../services/model-service';
import { SelectionService } from '../../services/selection-service';

@Component({
  selector: 'app-compare-page',
  imports: [CompareCard, LoadError, Message, RouterLink],
  templateUrl: './compare-page.html',
  styleUrl: './compare-page.css',
})
export class ComparePage implements OnInit {
  private readonly modelService = inject(ModelService);
  private readonly selectionService = inject(SelectionService);

  protected readonly models = signal<Model[]>([]);
  protected readonly loading = signal(true);
  protected readonly loadError = signal(false);
  protected readonly comparedModels = computed(() =>
    this.models().filter((model) => this.selectionService.selectedIds().includes(model.id)),
  );

  ngOnInit(): void {
    this.load();
  }

  protected load(): void {
    this.loading.set(true);
    this.loadError.set(false);

    this.modelService.getModels().subscribe({
      next: (models) => {
        this.models.set(models);
        this.loading.set(false);
      },
      error: () => {
        this.loadError.set(true);
        this.loading.set(false);
      },
    });
  }

  protected removeModel(id: string): void {
    this.selectionService.toggle(id);
  }
}
