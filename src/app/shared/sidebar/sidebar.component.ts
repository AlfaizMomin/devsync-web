import { Component } from '@angular/core';
import { SIDEBAR_CONFIG } from '../sidebar.config';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent {
  menuItems: any[] = [];
  role: string | null = '';
  isOpen = false;
  ngOnInit(): void {
    this.role = localStorage.getItem('role');
    this.menuItems = SIDEBAR_CONFIG[this.role!] || [];
    console.log('Role:', this.role);
    console.log('Menu Items:', this.menuItems);
  }
}
