import { Component } from '@angular/core';
import { HomeContentConfig, homeContent } from './home-content.config';

@Component({
  selector: 'app-company-home',
  templateUrl: './company-home.component.html',
  styleUrls: ['./company-home.component.scss']
})
export class CompanyHomeComponent {
  content: HomeContentConfig = homeContent;
}
