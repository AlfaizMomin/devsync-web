import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ManagerRoutingModule } from './manager-routing.module';
import { DashboardComponent } from './dashboard/dashboard.component';
import { BlockersComponent } from './blockers/blockers.component';
import { AnalyticsComponent } from './analytics/analytics.component';
import { SprintManagementComponent } from './sprint-management/sprint-management.component';


@NgModule({
  declarations: [
    DashboardComponent,
    BlockersComponent,
    AnalyticsComponent,
    SprintManagementComponent
  ],
  imports: [
    CommonModule,
    ManagerRoutingModule
  ]
})
export class ManagerModule { }
