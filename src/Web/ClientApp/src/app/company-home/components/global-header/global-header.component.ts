import { Component, HostListener, Input } from '@angular/core';
import { HeaderConfig, NavItem } from '../../home-content.config';

@Component({
  selector: 'app-global-header',
  templateUrl: './global-header.component.html',
  styleUrls: ['./global-header.component.scss']
})
export class GlobalHeaderComponent {
  @Input() config!: HeaderConfig;
  isSticky = false;
  mobileOpen = false;
  activeHoverIndex: number | null = null;
  mobileExpanded: Record<string, boolean> = {};

  @HostListener('window:scroll')
  onScroll(): void {
    this.isSticky = typeof window !== 'undefined' && window.pageYOffset > 8;
  }

  toggleMobile(): void {
    this.mobileOpen = !this.mobileOpen;
  }

  closeMobile(): void {
    this.mobileOpen = false;
  }

  setHover(index: number | null): void {
    this.activeHoverIndex = index;
  }

  toggleMobileGroup(item: NavItem): void {
    if (!item.label) {
      return;
    }
    this.mobileExpanded[item.label] = !this.mobileExpanded[item.label];
  }

  isExternal(url?: string): boolean {
    return !!url && /^https?:\/\//.test(url);
  }
}
