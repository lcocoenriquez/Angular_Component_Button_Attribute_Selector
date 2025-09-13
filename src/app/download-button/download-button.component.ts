import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'button[app-download]',
  template: `⬇ Descargar`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DownloadButton {}
