import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'button[type="reset"]',
  template: `<p>Este es un botón de reset personalizado</p>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ResetButton {}
