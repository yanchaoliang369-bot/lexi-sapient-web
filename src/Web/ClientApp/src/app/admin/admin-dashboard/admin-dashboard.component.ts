import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

interface SiteConfig {
  id: number;
  key: string;
  value: string;
  description?: string;
  category: string;
  isActive: boolean;
}

interface PageContent {
  id: number;
  pageKey: string;
  sectionKey: string;
  title?: string;
  subtitle?: string;
  content?: string;
  imageUrl?: string;
  iconClass?: string;
  linkUrl?: string;
  linkText?: string;
  sortOrder: number;
  metaData?: string;
  isActive: boolean;
}


interface ContentBlock {
  id: number;
  blockKey: string;
  name: string;
  blockType: string;
  title?: string;
  description?: string;
  iconClass?: string;
  imageUrl?: string;
  tags?: string;
  metaData?: string;
  sortOrder: number;
  isActive: boolean;
}

interface PageModule {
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
}

interface MediaItem {
  fileName: string;
  url: string;
  size: number;
  lastModified: string;
}

interface ChatConversation {
  sessionId: string;
  messageCount: number;
  unreadCount: number;
  lastMessageAt: string;
  lastMessage: string;
  lastSenderType: string;
}

interface ChatMessage {
  id: number;
  sessionId: string;
  senderType: string;
  message: string;
  isRead: boolean;
  created: string;
}

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.scss']
})
export class AdminDashboardComponent implements OnInit {
  activeTab = 'dashboard';
  
  // Data arrays
  siteConfigs: SiteConfig[] = [];
  pageContents: PageContent[] = [];
  contentBlocks: ContentBlock[] = [];
  pageModules: PageModule[] = [];
  mediaItems: MediaItem[] = [];
  selectedMediaUrl = '';
  pageModuleFilter = 'all';
  whitepaperPresets = [
    { key: 'definition', label: '定义与特性', type: 'list' },
    { key: 'modes', label: '应用模式', type: 'cards' },
    { key: 'background', label: '备案背景', type: 'text' },
    { key: 'process', label: '备案流程', type: 'cards' },
    { key: 'elements', label: '合规要素', type: 'list' },
    { key: 'materials', label: '资料清单', type: 'list' },
    { key: 'metrics', label: '安全指标', type: 'metrics' }
  ];
  chatConversations: ChatConversation[] = [];
  chatMessages: ChatMessage[] = [];
  selectedConversation?: ChatConversation;
  chatReplyMessage = '';
  
  // Loading states
  loading = {
    siteConfigs: false,
    pageContents: false,
    contentBlocks: false,
    pageModules: false,
    media: false,
    mediaUpload: false,
    chatConversations: false,
    chatMessages: false,
    chatSend: false
  };
  
  // Forms
  siteConfigForm: FormGroup;
  pageContentForm: FormGroup;
  contentBlockForm: FormGroup;
  pageModuleForm: FormGroup;
  
  // Edit mode
  editingItem: any = null;
  showForm = false;
  currentFormType = '';
  
  // Stats
  stats = {
    totalConfigs: 0,
    totalPages: 0,
    totalBlocks: 0
  };

  constructor(
    private http: HttpClient,
    private fb: FormBuilder
  ) {
    this.siteConfigForm = this.fb.group({
      key: ['', Validators.required],
      value: ['', Validators.required],
      description: [''],
      category: ['General', Validators.required],
      isActive: [true]
    });

    this.pageContentForm = this.fb.group({
      pageKey: ['', Validators.required],
      sectionKey: ['', Validators.required],
      title: [''],
      subtitle: [''],
      content: [''],
      imageUrl: [''],
      iconClass: [''],
      linkUrl: [''],
      linkText: [''],
      sortOrder: [0],
      metaData: [''],
      isActive: [true]
    });


    this.contentBlockForm = this.fb.group({
      blockKey: ['', Validators.required],
      name: ['', Validators.required],
      blockType: ['Service', Validators.required],
      title: [''],
      description: [''],
      iconClass: [''],
      imageUrl: [''],
      tags: [''],
      metaData: [''],
      sortOrder: [0],
      isActive: [true]
    });

    this.pageModuleForm = this.fb.group({
      pageKey: ['home', Validators.required],
      moduleKey: ['', Validators.required],
      moduleType: ['text', Validators.required],
      title: [''],
      subtitle: [''],
      body: [''],
      itemsJson: ['[]'],
      mediaUrl: [''],
      sortOrder: [0],
      isActive: [true]
    });
  }

  ngOnInit(): void {
    this.loadAllData();
  }

  loadAllData(): void {
    this.loadSiteConfigs();
    this.loadPageContents();
    this.loadContentBlocks();
    this.loadChatConversations();
    this.loadPageModules();
    this.loadMediaItems();
  }

  // Site Configs
  loadSiteConfigs(): void {
    this.loading.siteConfigs = true;
    this.http.get<SiteConfig[]>('/api/SiteConfigs').subscribe({
      next: (data) => {
        this.siteConfigs = data;
        this.stats.totalConfigs = data.length;
        this.loading.siteConfigs = false;
      },
      error: () => {
        this.loading.siteConfigs = false;
      }
    });
  }

  // Page Contents
  loadPageContents(): void {
    this.loading.pageContents = true;
    this.http.get<PageContent[]>('/api/PageContents').subscribe({
      next: (data) => {
        this.pageContents = data;
        this.stats.totalPages = data.length;
        this.loading.pageContents = false;
      },
      error: () => {
        this.loading.pageContents = false;
      }
    });
  }


  // Content Blocks
  loadContentBlocks(): void {
    this.loading.contentBlocks = true;
    this.http.get<ContentBlock[]>('/api/ContentBlocks').subscribe({
      next: (data) => {
        this.contentBlocks = data;
        this.stats.totalBlocks = data.length;
        this.loading.contentBlocks = false;
      },
      error: () => {
        this.loading.contentBlocks = false;
      }
    });
  }

  // Page Modules
  loadPageModules(): void {
    this.loading.pageModules = true;
    this.http.get<PageModule[]>('/api/PageModules').subscribe({
      next: (data) => {
        this.pageModules = data;
        this.loading.pageModules = false;
      },
      error: () => {
        this.loading.pageModules = false;
      }
    });
  }

  // Media Library
  loadMediaItems(): void {
    this.loading.media = true;
    this.http.get<MediaItem[]>('/api/Media/list').subscribe({
      next: (data) => {
        this.mediaItems = data;
        this.loading.media = false;
      },
      error: () => {
        this.loading.media = false;
      }
    });
  }

  uploadMedia(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) {
      return;
    }

    const formData = new FormData();
    formData.append('file', input.files[0]);
    this.loading.mediaUpload = true;
    this.http.post<MediaItem>('/api/Media/upload', formData).subscribe({
      next: (item) => {
        this.mediaItems = [item, ...this.mediaItems];
        this.loading.mediaUpload = false;
        input.value = '';
      },
      error: () => {
        this.loading.mediaUpload = false;
      }
    });
  }

  deleteMedia(item: MediaItem): void {
    this.http.delete(`/api/Media/${item.fileName}`).subscribe({
      next: () => {
        this.mediaItems = this.mediaItems.filter((media) => media.fileName !== item.fileName);
      }
    });
  }

  selectMedia(url: string): void {
    this.selectedMediaUrl = url;
    if (this.currentFormType === 'pageModule') {
      this.pageModuleForm.patchValue({ mediaUrl: url });
    }
  }

  applyWhitepaperPreset(key: string): void {
    const preset = this.whitepaperPresets.find((item) => item.key === key);
    if (!preset) {
      return;
    }
    this.pageModuleForm.patchValue({
      pageKey: 'whitepaper',
      moduleKey: preset.key,
      moduleType: preset.type
    });
  }

  getFilteredPageModules(): PageModule[] {
    if (this.pageModuleFilter === 'all') {
      return this.pageModules;
    }
    return this.pageModules.filter((module) => module.pageKey === this.pageModuleFilter);
  }

  // Chat Conversations
  loadChatConversations(): void {
    this.loading.chatConversations = true;
    this.http.get<ChatConversation[]>('/api/ChatMessages/conversations').subscribe({
      next: (data) => {
        this.chatConversations = data;
        this.loading.chatConversations = false;
      },
      error: () => {
        this.loading.chatConversations = false;
      }
    });
  }

  selectConversation(conversation: ChatConversation): void {
    this.selectedConversation = conversation;
    this.loadChatMessages(conversation.sessionId);
    this.markConversationRead(conversation.sessionId);
  }

  loadChatMessages(sessionId: string): void {
    this.loading.chatMessages = true;
    this.http.get<ChatMessage[]>(`/api/ChatMessages/conversations/${sessionId}`).subscribe({
      next: (data) => {
        this.chatMessages = data;
        this.loading.chatMessages = false;
      },
      error: () => {
        this.loading.chatMessages = false;
      }
    });
  }

  sendAdminReply(): void {
    if (!this.selectedConversation || !this.chatReplyMessage.trim()) {
      return;
    }

    const payload = {
      sessionId: this.selectedConversation.sessionId,
      message: this.chatReplyMessage.trim()
    };

    this.loading.chatSend = true;
    this.http.post<ChatMessage>('/api/ChatMessages/admin-reply', payload).subscribe({
      next: (data) => {
        this.chatReplyMessage = '';
        this.chatMessages = [...this.chatMessages, data];
        this.loading.chatSend = false;
        this.loadChatConversations();
      },
      error: () => {
        this.loading.chatSend = false;
      }
    });
  }

  markConversationRead(sessionId: string): void {
    this.http.post(`/api/ChatMessages/conversations/${sessionId}/mark-read`, {}).subscribe({
      next: () => {
        this.chatConversations = this.chatConversations.map((item) => {
          if (item.sessionId === sessionId) {
            return { ...item, unreadCount: 0 };
          }
          return item;
        });
      }
    });
  }

  // Tab switching
  setActiveTab(tab: string): void {
    this.activeTab = tab;
    this.closeForm();
  }

  // Form operations
  openCreateForm(type: string): void {
    this.editingItem = null;
    this.currentFormType = type;
    this.showForm = true;
    this.resetForm(type);
  }

  openEditForm(type: string, item: any): void {
    this.editingItem = item;
    this.currentFormType = type;
    this.showForm = true;
    this.populateForm(type, item);
  }

  closeForm(): void {
    this.showForm = false;
    this.editingItem = null;
    this.currentFormType = '';
  }

  resetForm(type: string): void {
    switch (type) {
      case 'siteConfig':
        this.siteConfigForm.reset({ category: 'General', isActive: true });
        break;
      case 'pageContent':
        this.pageContentForm.reset({ sortOrder: 0, isActive: true });
        break;
      case 'contentBlock':
        this.contentBlockForm.reset({ blockType: 'Service', sortOrder: 0, isActive: true });
        break;
      case 'pageModule':
        this.pageModuleForm.reset({
          pageKey: 'home',
          moduleType: 'text',
          itemsJson: '[]',
          sortOrder: 0,
          isActive: true
        });
        break;
    }
  }

  populateForm(type: string, item: any): void {
    switch (type) {
      case 'siteConfig':
        this.siteConfigForm.patchValue(item);
        break;
      case 'pageContent':
        this.pageContentForm.patchValue(item);
        break;
      case 'contentBlock':
        this.contentBlockForm.patchValue(item);
        break;
      case 'pageModule':
        this.pageModuleForm.patchValue(item);
        break;
    }
  }

  // Save operations
  saveSiteConfig(): void {
    if (this.siteConfigForm.invalid) return;
    
    const data = this.siteConfigForm.value;
    
    if (this.editingItem) {
      this.http.put(`/api/SiteConfigs/${this.editingItem.id}`, data).subscribe({
        next: () => {
          this.loadSiteConfigs();
          this.closeForm();
        }
      });
    } else {
      this.http.post('/api/SiteConfigs', data).subscribe({
        next: () => {
          this.loadSiteConfigs();
          this.closeForm();
        }
      });
    }
  }

  savePageContent(): void {
    if (this.pageContentForm.invalid) return;
    
    const data = this.pageContentForm.value;
    
    if (this.editingItem) {
      this.http.put(`/api/PageContents/${this.editingItem.id}`, data).subscribe({
        next: () => {
          this.loadPageContents();
          this.closeForm();
        }
      });
    } else {
      this.http.post('/api/PageContents', data).subscribe({
        next: () => {
          this.loadPageContents();
          this.closeForm();
        }
      });
    }
  }


  saveContentBlock(): void {
    if (this.contentBlockForm.invalid) return;
    
    const data = this.contentBlockForm.value;
    
    if (this.editingItem) {
      this.http.put(`/api/ContentBlocks/${this.editingItem.id}`, data).subscribe({
        next: () => {
          this.loadContentBlocks();
          this.closeForm();
        }
      });
    } else {
      this.http.post('/api/ContentBlocks', data).subscribe({
        next: () => {
          this.loadContentBlocks();
          this.closeForm();
        }
      });
    }
  }

  savePageModule(): void {
    if (this.pageModuleForm.invalid) return;

    const data = this.pageModuleForm.value;

    if (this.editingItem) {
      this.http.put(`/api/PageModules/${this.editingItem.id}`, data).subscribe({
        next: () => {
          this.loadPageModules();
          this.closeForm();
        }
      });
    } else {
      this.http.post('/api/PageModules', data).subscribe({
        next: () => {
          this.loadPageModules();
          this.closeForm();
        }
      });
    }
  }

  // Delete operations
  deleteSiteConfig(id: number): void {
    if (confirm('确定要删除这个配置吗？')) {
      this.http.delete(`/api/SiteConfigs/${id}`).subscribe({
        next: () => this.loadSiteConfigs()
      });
    }
  }

  deletePageContent(id: number): void {
    if (confirm('确定要删除这个页面内容吗？')) {
      this.http.delete(`/api/PageContents/${id}`).subscribe({
        next: () => this.loadPageContents()
      });
    }
  }


  deleteContentBlock(id: number): void {
    if (confirm('确定要删除这个内容区块吗？')) {
      this.http.delete(`/api/ContentBlocks/${id}`).subscribe({
        next: () => this.loadContentBlocks()
      });
    }
  }

  deletePageModule(id: number): void {
    if (confirm('确定要删除这个页面模块吗？')) {
      this.http.delete(`/api/PageModules/${id}`).subscribe({
        next: () => this.loadPageModules()
      });
    }
  }

  // Helper methods
  getBlockTypeLabel(type: string): string {
    const labels: { [key: string]: string } = {
      'Service': '服务',
      'Advantage': '优势',
      'Solution': '解决方案',
      'Industry': '行业',
      'Process': '流程',
      'Metric': '指标'
    };
    return labels[type] || type;
  }
}
