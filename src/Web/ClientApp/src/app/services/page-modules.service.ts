import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface PageModule {
  id: number;
  pageKey: string;
  moduleKey: string;
  moduleType: string;
  title?: string;
  subtitle?: string;
  body?: string;
  itemsJson?: string;
  mediaUrl?: string;
  sortOrder: number;
  isActive: boolean;
  items?: string[];
}

@Injectable({ providedIn: 'root' })
export class PageModulesService {
  constructor(private http: HttpClient) {}

  getModules(pageKey: string): Observable<PageModule[]> {
    return this.http.get<PageModule[]>(`/api/PageModules/page/${pageKey}`);
  }
}
