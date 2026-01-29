import { Component, Input } from '@angular/core';
import { QuickLinkItem } from '../../home-content.config';

@Component({
  selector: 'app-quick-links',
  templateUrl: './quick-links.component.html',
  styleUrls: ['./quick-links.component.scss']
})
export class QuickLinksComponent {
  @Input() links: QuickLinkItem[] = [];
}
