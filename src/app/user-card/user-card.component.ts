import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-user-card',
  template: `<p>Tarjeta de usuario</p>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserCard {}
