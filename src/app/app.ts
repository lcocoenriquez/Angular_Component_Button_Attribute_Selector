import { Component, signal } from '@angular/core';
import { HelloWorld } from './hello-world/hello-world.component';
import { HighlightText } from './highlight/highlight.component';
import { FancyBox } from './fancy-box/fancy-box.component';
import { InputChecker } from './input-checker/input-checker.component';

@Component({
  selector: 'app-root',
  imports: [HelloWorld, HighlightText, FancyBox, InputChecker],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('myapp');
}
