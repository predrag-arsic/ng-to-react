import { ChangeDetectionStrategy, Component } from '@angular/core';

import { SimpleForm } from './features/simple-form/simple-form';

@Component({
  selector: 'app-root',
  imports: [SimpleForm],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {}
