import { Component } from '@angular/core';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.scss']
})
export class AdminComponent {
  isSidebarCollapsed = false;
  
  menuItems = [
    { icon: 'bi-speedometer2', label: '仪表盘', route: '/admin' },
    { icon: 'bi-file-earmark-text', label: '页面内容', route: '/admin/pages' },
    { icon: 'bi-gear', label: '网站配置', route: '/admin/settings' },
    { icon: 'bi-grid-3x3', label: '内容区块', route: '/admin/blocks' }
  ];

  toggleSidebar(): void {
    this.isSidebarCollapsed = !this.isSidebarCollapsed;
  }
}
