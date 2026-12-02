import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { APP_CONFIG } from '../../../core/config/app-config';
import { FormState } from './form-state.model';

/** Data access for the simple form's predefined state. */
@Injectable({ providedIn: 'root' })
export class FormStateApi {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = inject(APP_CONFIG).apiBaseUrl;

  getFormState(): Observable<FormState> {
    return this.http.get<FormState>(`${this.baseUrl}/form`);
  }
}
