import { Component, input, output } from '@angular/core';
import { Provider } from '../../models/provider';

@Component({
  selector: 'app-filters',
  templateUrl: './filters.html',
  styleUrl: './filters.css',
})
export class Filters {
  readonly providers = input.required<Provider[]>();
  readonly provider = input('');
  readonly providerChange = output<string>();
  readonly search = input('');
  readonly searchChange = output<string>();
}
