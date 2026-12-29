import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'contextSize',
})
export class ContextSizePipe implements PipeTransform {
  transform(tokens: number): string {
    if (tokens >= 1_000_000) {
      const millions = tokens / 1_000_000;
      return millions.toLocaleString('fr', { maximumFractionDigits: 2 }) + 'M';
    }
    return Math.round(tokens / 1_000) + 'K';
  }
}
