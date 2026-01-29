import { Component, Input } from '@angular/core';
import { FloatingSidebarConfig } from '../../home-content.config';

@Component({
  selector: 'app-floating-sidebar',
  templateUrl: './floating-sidebar.component.html',
  styleUrls: ['./floating-sidebar.component.scss']
})
export class FloatingSidebarComponent {
  @Input() config!: FloatingSidebarConfig;
  isCollapsed = false;

  toggle(): void {
    this.isCollapsed = !this.isCollapsed;
  }
}
