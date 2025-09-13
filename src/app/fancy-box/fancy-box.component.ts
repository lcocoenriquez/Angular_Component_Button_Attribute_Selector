import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: '.fancy-box',
  template: `<div style="border: 2px solid blue; padding: 10px">Caja bonita</div>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FancyBox {}
