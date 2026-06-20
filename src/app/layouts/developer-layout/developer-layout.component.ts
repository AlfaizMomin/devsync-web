import { Component } from '@angular/core';
import { SharedModule } from 'src/app/shared/shared.module';
import { RouterOutlet } from '@angular/router';
@Component({
  selector: 'app-developer-layout',
  templateUrl: './developer-layout.component.html',
  styleUrls: ['./developer-layout.component.scss'],
  standalone:true,
  imports:[SharedModule,RouterOutlet]
})
export class DeveloperLayoutComponent {

  toggleSidebar() {
    document.getElementById('wrapper')?.classList.toggle('toggled');
  }
}
