import { Component, input } from '@angular/core';
import { Provider } from '../../models/provider';

@Component({
  selector: 'app-filters',
  templateUrl: './filters.html',
  styleUrl: './filters.css',
})
export class Filters {
  readonly providers = input.required<Provider[]>();
}
