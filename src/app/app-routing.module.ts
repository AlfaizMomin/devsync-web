import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { provideHttpClient } from '@angular/common/http';

const routes: Routes = [
  // { path: '', component: LoginComponent },
   { path: 'login', component: LoginComponent },
    
    {
    path: 'developer',
    loadChildren: () =>
      import('./features/developer/developer.module')
        .then(m => m.DeveloperModule)
  },
  {
    path: 'admin',
    loadChildren:()=>
      import('./features/admin/admin-routing.module')
      .then(m=>m.AdminRoutingModule)
  },
   {
    path: 'manager',
    loadChildren:()=>
      import('./features/manager/manager.module')
      .then(m=>m.ManagerModule)
  },
  { path: '**', component: LoginComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
  providers: [provideHttpClient()]
})
export class AppRoutingModule { }
