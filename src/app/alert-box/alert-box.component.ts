import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'alert-box, [alert]',
  template: `<div style="color: red">⚠ Alerta</div>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AlertBox {}
