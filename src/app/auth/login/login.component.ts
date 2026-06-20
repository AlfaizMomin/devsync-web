import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AdminRoutingModule } from "src/app/features/admin/admin-routing.module";

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  standalone:true,
  imports: [ReactiveFormsModule, CommonModule, AdminRoutingModule,RouterModule ]
})
export class LoginComponent {
userForm:any;
userTypes:any=['developer','manager','admin']
constructor(){
this.userForm = new FormGroup({
  email:new FormControl('', Validators.required),
  password: new FormControl('',Validators.required)
})
}

login() {
  console.log(this.userForm.value);
}

onSelectRole(role: string) {
  console.log('Role selected:', role);
  localStorage.clear(); // Clear previous role before setting new one
  localStorage.setItem('role', role);
}
}
