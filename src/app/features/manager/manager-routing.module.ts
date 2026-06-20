import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DeveloperLayoutComponent } from 'src/app/layouts/developer-layout/developer-layout.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { BlockersComponent } from './blockers/blockers.component';
import { AnalyticsComponent } from './analytics/analytics.component';
import { SprintManagementComponent } from './sprint-management/sprint-management.component';
const routes: Routes = [
  {
      path: '',
      component: DeveloperLayoutComponent,
      children: [
        { path: 'dashboard', component: DashboardComponent },
        { path: 'blockers', component: BlockersComponent },
        { path: 'analytics', component: AnalyticsComponent },
        { path: 'sprint', component: SprintManagementComponent },
        { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
      ]
    }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ManagerRoutingModule { }
