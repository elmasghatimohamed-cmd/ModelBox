import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CompareButton } from '../../components/compare-button/compare-button';
import { DotBoard } from '../../components/dot-board/dot-board';
import { LoadError } from '../../components/load-error/load-error';
import { Message } from '../../components/message/message';
import { SpecsList } from '../../components/specs-list/specs-list';
import { Model } from '../../models/model';
import { ModelService } from '../../services/model-service';
import { SelectionService } from '../../services/selection-service';

@Component({
  selector: 'app-model-detail-page',
  imports: [CompareButton, DotBoard, LoadError, Message, RouterLink, SpecsList],
  templateUrl: './model-detail-page.html',
  styleUrl: './model-detail-page.css',
})
export class ModelDetailPage implements OnInit {
  private readonly modelService = inject(ModelService);
  private readonly selectionService = inject(SelectionService);

  readonly id = input.required<string>();
  protected readonly model = signal<Model | null>(null);
  protected readonly notFound = signal(false);
  protected readonly loadError = signal(false);
  protected readonly selected = computed(() =>
    this.selectionService.selectedIds().includes(this.id()),
  );
  protected readonly selectionFull = this.selectionService.isFull;

  ngOnInit(): void {
    this.load();
  }

  protected load(): void {
    this.loadError.set(false);

    this.modelService.getModel(this.id()).subscribe({
      next: (model) => this.model.set(model),
      error: (error: HttpErrorResponse) => {
        if (error.status === 404) {
          this.notFound.set(true);
        } else {
          this.loadError.set(true);
        }
      },
    });
  }

  protected toggleCompare(): void {
    this.selectionService.toggle(this.id());
  }
}
