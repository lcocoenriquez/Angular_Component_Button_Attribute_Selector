import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'input:not([type="password"])',
  template: `<p>Este input NO es contraseña</p>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InputChecker {}
