import { Component, Input } from '@angular/core';
import { SectionConfig } from '../../home-content.config';

@Component({
  selector: 'app-home-sections',
  templateUrl: './home-sections.component.html',
  styleUrls: ['./home-sections.component.scss']
})
export class HomeSectionsComponent {
  @Input() sections: SectionConfig[] = [];

  tabState: Record<string, number> = {};

  activeTab(section: SectionConfig): number {
    const key = section.id || section.title;
    if (this.tabState[key] === undefined) {
      this.tabState[key] = 0;
    }
    return this.tabState[key];
  }

  setTab(section: SectionConfig, index: number): void {
    const key = section.id || section.title;
    this.tabState[key] = index;
  }
}
