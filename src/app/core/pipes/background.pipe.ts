import { Host, HostBinding, HostListener, Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'background'
})
export class BackgroundPipe implements PipeTransform {
  // @HostBinding('style.background') background = 'red';
  // @HostListener('onhover') onClick() {
  //   this.background = this.background === 'red' ? 'blue' : 'red';
  // }
  transform(value: any[], ...args: any[]): any[] {
    console.log('BackgroundPipe called with value:', value, 'and args:', args);
    return value.filter((item: any) => item.value > args[0]);
    
  }

}
