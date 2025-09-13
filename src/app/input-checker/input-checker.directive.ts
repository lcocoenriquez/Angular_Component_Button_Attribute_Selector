import { Directive, ElementRef, Renderer2, inject } from '@angular/core';

@Directive({
  selector: 'input:not([type="password"])',
  standalone: true,
})
export class InputChecker {
  private elementRef = inject(ElementRef);
  private renderer = inject(Renderer2);

  constructor() {
    const p = this.renderer.createElement('p');
    const text = this.renderer.createText('Este input NO es contraseña');
    this.renderer.appendChild(p, text);
    this.renderer.appendChild(this.elementRef.nativeElement.parentElement, p);
  }
}
