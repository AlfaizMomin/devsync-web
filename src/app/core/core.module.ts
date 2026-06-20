import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BackgroundPipe } from './pipes/background.pipe';
import { DirectiveDirective } from './directives/directive.directive';
import { HttpClientModule } from '@angular/common/http';



@NgModule({
  declarations: [
    BackgroundPipe,
    DirectiveDirective
  ],
  imports: [
    CommonModule,
    HttpClientModule
  ],
  providers:[]
})
export class CoreModule { }
