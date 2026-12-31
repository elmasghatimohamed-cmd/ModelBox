import { Injectable, computed, signal } from '@angular/core';

const MAX_SELECTION = 3;

@Injectable({
  providedIn: 'root',
})
export class SelectionService {
  private readonly ids = signal<string[]>([]);
  readonly selectedIds = this.ids.asReadonly();
  readonly isFull = computed(() => this.ids().length >= MAX_SELECTION);

  toggle(id: string): void {
    if (this.ids().includes(id)) {
      this.ids.update((ids) => ids.filter((selectedId) => selectedId !== id));
    } else if (!this.isFull()) {
      this.ids.update((ids) => [...ids, id]);
    }
  }
}
