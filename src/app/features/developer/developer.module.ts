import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DeveloperRoutingModule } from './developer-routing.module';
import { StandupFormComponent } from './standup-form/standup-form.component';
import { HistoryComponent } from './history/history.component';
import { TeamStatusComponent } from './team-status/team-status.component';
import { ReactiveFormsModule } from '@angular/forms';
import { DirectiveDirective } from 'src/app/core/directives/directive.directive';

@NgModule({
  declarations: [
    StandupFormComponent,
    HistoryComponent,
    TeamStatusComponent
  ],
  imports: [
    CommonModule,
    DeveloperRoutingModule,
    ReactiveFormsModule
  ],
})
export class DeveloperModule { }
