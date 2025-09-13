import { Component, signal } from '@angular/core';
import { HelloWorld } from './hello-world/hello-world.component';
import { HighlightText } from './highlight/highlight.component';
import { FancyBox } from './fancy-box/fancy-box.component';
import { InputChecker } from './input-checker/input-checker.directive';
import { ResetButton } from './reset-button/reset-button.component';
import { AlertBox } from './alert-box/alert-box.component';
import { UserCard } from './user-card/user-card.component';
import { DownloadButton } from './download-button/download-button.component';

@Component({
  selector: 'app-root',
  imports: [HelloWorld, HighlightText, FancyBox, InputChecker, ResetButton, AlertBox, UserCard, DownloadButton],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('myapp');
}
