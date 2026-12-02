import { Component, inject, OnInit, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

interface FormState {
  name: string;
  date: string;
}

const API_URL = 'http://localhost:3001/api/form';

@Component({
  imports: [FormsModule],
  selector: 'app-root',
  template: `
    <main class="container">
      <form class="form" (ngSubmit)="onSubmit()">
        <h1>Simple form</h1>
        @if (loading()) {
          <p class="status">Loading…</p>
        }
        @if (error()) {
          <p class="status status-error">{{ error() }}</p>
        }
        <label>
          Name
          <input type="text" name="name" [(ngModel)]="name" [disabled]="loading()" required />
        </label>
        <label>
          Date
          <input type="date" name="date" [(ngModel)]="date" [disabled]="loading()" required />
        </label>
        <button type="submit" [disabled]="loading()">Submit</button>
      </form>
    </main>
  `,
})
export class App implements OnInit {
  private readonly http = inject(HttpClient);

  protected readonly name = signal('');
  protected readonly date = signal('');
  protected readonly loading = signal(true);
  protected readonly error = signal('');

  ngOnInit(): void {
    this.http.get<FormState>(API_URL).subscribe({
      next: (state) => {
        this.name.set(state.name);
        this.date.set(state.date);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Could not load form data.');
        this.loading.set(false);
      },
    });
  }

  protected onSubmit(): void {
    console.warn(JSON.stringify({ name: this.name(), date: this.date() }));
  }
}
