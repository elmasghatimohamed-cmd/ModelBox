import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, shareReplay } from 'rxjs';
import { Model } from '../models/model';
import { Provider } from '../models/provider';

@Injectable({
  providedIn: 'root',
})
export class ModelService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:3000';

  private readonly models$ = this.http
    .get<Model[]>(`${this.apiUrl}/models`)
    .pipe(shareReplay(1));

  private readonly providers$ = this.http
    .get<Provider[]>(`${this.apiUrl}/providers`)
    .pipe(shareReplay(1));

  getModels(): Observable<Model[]> {
    return this.models$;
  }

  getModel(id: string): Observable<Model> {
    return this.http.get<Model>(`${this.apiUrl}/models/${id}`);
  }

  getProviders(): Observable<Provider[]> {
    return this.providers$;
  }
}
