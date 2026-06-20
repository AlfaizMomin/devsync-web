import { Directive, HostListener } from '@angular/core';

@Directive({
  selector: '[appDirective]'
})
export class DirectiveDirective {

  constructor() { }
  @HostListener('click') onClick() {
    console.log('Directive clicked!');
  }
}
