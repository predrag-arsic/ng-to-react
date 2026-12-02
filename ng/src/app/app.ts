import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-root',
  template: `
    <main class="container">
      <form class="form" (ngSubmit)="onSubmit()">
        <h1>Simple form</h1>
        <label>
          Name
          <input type="text" name="name" [(ngModel)]="name" required />
        </label>
        <label>
          Date
          <input type="date" name="date" [(ngModel)]="date" required />
        </label>
        <button type="submit">Submit</button>
      </form>
    </main>
  `,
})
export class App {
  protected name = '';
  protected date = '';

  protected onSubmit(): void {
    console.warn(JSON.stringify({ name: this.name, date: this.date }));
  }
}
