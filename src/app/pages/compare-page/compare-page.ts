import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CompareCard } from '../../components/compare-card/compare-card';
import { Message } from '../../components/message/message';
import { MODELS } from '../../data/models';

@Component({
  selector: 'app-compare-page',
  imports: [CompareCard, Message, RouterLink],
  templateUrl: './compare-page.html',
  styleUrl: './compare-page.css',
})
export class ComparePage {
  protected readonly selectedIds = signal(['1', '4', '8']);
  protected readonly models = computed(() =>
    MODELS.filter((model) => this.selectedIds().includes(model.id)),
  );

  protected removeModel(id: string): void {
    this.selectedIds.update((ids) => ids.filter((selectedId) => selectedId !== id));
  }
}
