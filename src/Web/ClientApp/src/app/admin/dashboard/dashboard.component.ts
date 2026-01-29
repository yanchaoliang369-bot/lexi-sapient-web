import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  stats = {
    pageContents: 0,
    siteConfigs: 0,
    contentBlocks: 0
  };

  recentActivities: any[] = [];
  isLoading = true;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadStats();
  }

  loadStats(): void {
    this.isLoading = true;
    
    // 加载各项统计数据
    this.http.get<any[]>('/api/PageContents').subscribe({
      next: (data) => this.stats.pageContents = data.length,
      error: () => this.stats.pageContents = 0
    });

    this.http.get<any[]>('/api/SiteConfigs').subscribe({
      next: (data) => this.stats.siteConfigs = data.length,
      error: () => this.stats.siteConfigs = 0
    });

    this.http.get<any[]>('/api/ContentBlocks').subscribe({
      next: (data) => {
        this.stats.contentBlocks = data.length;
        this.isLoading = false;
      },
      error: () => {
        this.stats.contentBlocks = 0;
        this.isLoading = false;
      }
    });
  }
}
