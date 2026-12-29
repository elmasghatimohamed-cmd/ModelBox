import { Component, computed, input, output } from '@angular/core';
import { Model } from '../../models/model';
import { SpecsList } from '../specs-list/specs-list';

@Component({
  selector: 'app-compare-card',
  imports: [SpecsList],
  templateUrl: './compare-card.html',
  styleUrl: './compare-card.css',
})
export class CompareCard {
  readonly model = input.required<Model>();
  readonly remove = output<void>();
  protected readonly points = computed(() =>
    Array.from({ length: Math.round(this.model().outputPrice) }, (_, index) => index),
  );
}
