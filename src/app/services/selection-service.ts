import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class SelectionService {
  private readonly ids = signal<string[]>([]);
  readonly selectedIds = this.ids.asReadonly();

  toggle(id: string): void {
    this.ids.update((ids) =>
      ids.includes(id) ? ids.filter((selectedId) => selectedId !== id) : [...ids, id],
    );
  }
}
