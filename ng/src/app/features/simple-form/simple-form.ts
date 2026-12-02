import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule, NgForm } from '@angular/forms';
import { finalize } from 'rxjs';

import { FormState } from './data/form-state.model';
import { FormStateApi } from './data/form-state-api';

@Component({
  selector: 'app-simple-form',
  imports: [FormsModule],
  templateUrl: './simple-form.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // Keep the host element out of layout so the DOM matches the React app (shared CSS).
  host: { style: 'display: contents' },
})
export class SimpleForm implements OnInit {
  private readonly api = inject(FormStateApi);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly name = signal('');
  protected readonly date = signal('');
  protected readonly loading = signal(true);
  protected readonly error = signal<string | null>(null);

  ngOnInit(): void {
    this.api
      .getFormState()
      .pipe(
        finalize(() => this.loading.set(false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: (state) => this.applyState(state),
        error: (err: unknown) => {
          console.error('Failed to load form state', err);
          this.error.set('Could not load form data.');
        },
      });
  }

  protected onSubmit(form: NgForm): void {
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }

    const payload: FormState = { name: this.name(), date: this.date() };
    console.warn(JSON.stringify(payload));
  }

  private applyState(state: FormState): void {
    this.name.set(state.name);
    this.date.set(state.date);
  }
}
