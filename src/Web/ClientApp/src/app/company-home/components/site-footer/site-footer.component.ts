import { Component, Input } from '@angular/core';
import { FooterConfig } from '../../home-content.config';

@Component({
  selector: 'app-site-footer',
  templateUrl: './site-footer.component.html',
  styleUrls: ['./site-footer.component.scss']
})
export class SiteFooterComponent {
  @Input() config!: FooterConfig;
}
