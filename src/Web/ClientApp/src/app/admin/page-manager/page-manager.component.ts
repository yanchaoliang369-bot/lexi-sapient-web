import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface PageContent {
  id: number;
  pageKey: string;
  sectionKey: string;
  title: string;
  subtitle: string;
  content: string;
  imageUrl: string;
  iconClass: string;
  linkUrl: string;
  linkText: string;
  sortOrder: number;
  metaData: string;
  isActive: boolean;
}

@Component({
  selector: 'app-page-manager',
  templateUrl: './page-manager.component.html',
  styleUrls: ['./page-manager.component.scss']
})
export class PageManagerComponent implements OnInit {
  pageContents: PageContent[] = [];
  filteredContents: PageContent[] = [];
  isLoading = true;
  showModal = false;
  isEditing = false;
  currentItem: Partial<PageContent> = {};
  filterPage = '';
  
  pageOptions = ['home', 'services', 'advantages', 'contact', 'about'];
  sectionOptions = ['hero', 'about', 'services', 'advantages', 'contact', 'footer', 'cta'];

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.isLoading = true;
    this.http.get<PageContent[]>('/api/PageContents').subscribe({
      next: (data) => {
        this.pageContents = data;
        this.applyFilter();
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading page contents:', err);
        this.isLoading = false;
      }
    });
  }

  applyFilter(): void {
    if (this.filterPage) {
      this.filteredContents = this.pageContents.filter(c => c.pageKey === this.filterPage);
    } else {
      this.filteredContents = [...this.pageContents];
    }
  }

  openAddModal(): void {
    this.isEditing = false;
    this.currentItem = {
      pageKey: 'home',
      sectionKey: 'hero',
      title: '',
      subtitle: '',
      content: '',
      imageUrl: '',
      iconClass: '',
      linkUrl: '',
      linkText: '',
      sortOrder: 0,
      metaData: '',
      isActive: true
    };
    this.showModal = true;
  }

  openEditModal(item: PageContent): void {
    this.isEditing = true;
    this.currentItem = { ...item };
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
    this.currentItem = {};
  }

  saveItem(): void {
    if (this.isEditing && this.currentItem.id) {
      this.http.put(`/api/PageContents/${this.currentItem.id}`, this.currentItem).subscribe({
        next: () => {
          this.loadData();
          this.closeModal();
        },
        error: (err) => console.error('Error updating:', err)
      });
    } else {
      this.http.post<number>('/api/PageContents', this.currentItem).subscribe({
        next: () => {
          this.loadData();
          this.closeModal();
        },
        error: (err) => console.error('Error creating:', err)
      });
    }
  }

  deleteItem(id: number): void {
    if (confirm('确定要删除这条记录吗？')) {
      this.http.delete(`/api/PageContents/${id}`).subscribe({
        next: () => this.loadData(),
        error: (err) => console.error('Error deleting:', err)
      });
    }
  }

  toggleActive(item: PageContent): void {
    const updated = { ...item, isActive: !item.isActive };
    this.http.put(`/api/PageContents/${item.id}`, updated).subscribe({
      next: () => this.loadData(),
      error: (err) => console.error('Error toggling:', err)
    });
  }
}
