import { Component, computed, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CompareButton } from '../../components/compare-button/compare-button';
import { DotBoard } from '../../components/dot-board/dot-board';
import { Message } from '../../components/message/message';
import { SpecsList } from '../../components/specs-list/specs-list';
import { MODELS } from '../../data/models';

@Component({
  selector: 'app-model-detail-page',
  imports: [CompareButton, DotBoard, Message, RouterLink, SpecsList],
  templateUrl: './model-detail-page.html',
  styleUrl: './model-detail-page.css',
})
export class ModelDetailPage {
  readonly id = input.required<string>();
  protected readonly model = computed(() => MODELS.find((model) => model.id === this.id()));
  protected readonly selected = signal(false);

  protected toggleCompare(): void {
    this.selected.update((selected) => !selected);
  }
}
