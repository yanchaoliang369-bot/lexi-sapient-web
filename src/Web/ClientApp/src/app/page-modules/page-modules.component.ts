import { Component, Input } from '@angular/core';
import { PageModule } from '../services/page-modules.service';

@Component({
  selector: 'app-page-modules',
  templateUrl: './page-modules.component.html',
  styleUrls: ['./page-modules.component.scss']
})
export class PageModulesComponent {
  @Input() modules: PageModule[] = [];

  parseItems(module: PageModule): string[] {
    if (module.items && Array.isArray(module.items)) {
      return module.items;
    }

    if (!module.itemsJson) {
      return [];
    }

    try {
      const parsed = JSON.parse(module.itemsJson);
      if (Array.isArray(parsed)) {
        return parsed.map((item) => `${item}`);
      }
      return [];
    } catch {
      return [];
    }
  }
}
