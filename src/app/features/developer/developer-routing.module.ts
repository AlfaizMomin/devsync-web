import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DeveloperLayoutComponent } from 'src/app/layouts/developer-layout/developer-layout.component';
import { StandupFormComponent } from './standup-form/standup-form.component';
import { HistoryComponent } from './history/history.component';
import { TeamStatusComponent } from './team-status/team-status.component';

const routes: Routes = [
{
    path: '',
    component: DeveloperLayoutComponent,
    children: [
      { path: 'standup', component: StandupFormComponent },
      { path: 'history', component: HistoryComponent },
      { path: 'team', component: TeamStatusComponent },

      { path: '', redirectTo: 'standup', pathMatch: 'full' }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DeveloperRoutingModule { }
