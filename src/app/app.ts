import { Component, signal } from '@angular/core';
import { HelloWorld } from './hello-world/hello-world.component';
import { HighlightText } from './highlight/highlight.component';
import { FancyBox } from './fancy-box/fancy-box.component';

@Component({
  selector: 'app-root',
  imports: [HelloWorld, HighlightText, FancyBox],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('myapp');
}
