import { Component, computed, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { SelectionService } from './services/selection-service';

@Component({
  selector: 'app-root',
  imports: [Header, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly selectionService = inject(SelectionService);
  protected readonly count = computed(() => this.selectionService.selectedIds().length);
}
