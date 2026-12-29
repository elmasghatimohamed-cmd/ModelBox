import { Pipe, PipeTransform } from '@angular/core';
import { Model } from '../models/model';

const LABELS: Record<Model['status'], string> = {
  available: 'Disponible',
  preview: 'Préversion',
  deprecated: 'Déprécié',
};

@Pipe({
  name: 'statusLabel',
})
export class StatusLabelPipe implements PipeTransform {
  transform(status: Model['status']): string {
    return LABELS[status];
  }
}
