import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { PageModule, PageModulesService } from '../services/page-modules.service';

interface ContactForm {
  name: string;
  phone: string;
  email: string;
  company: string;
  message: string;
}

interface ApiTestResult {
  status: 'idle' | 'testing' | 'success' | 'error';
  message: string;
  responseTime?: number;
}

@Component({
  selector: 'app-contact-page',
  templateUrl: './contact-page.component.html',
  styleUrls: ['./contact-page.component.scss']
})
export class ContactPageComponent {
  modules: PageModule[] = [];
  hasModules = false;
  form: ContactForm = {
    name: '',
    phone: '',
    email: '',
    company: '',
    message: ''
  };

  apiUrl: string = '';
  apiTestResult: ApiTestResult = {
    status: 'idle',
    message: ''
  };

  isSubmitting: boolean = false;
  submitSuccess: boolean = false;
  submitError: string = '';

  constructor(private http: HttpClient, private pageModulesService: PageModulesService) {
    this.loadModules();
  }

  private loadModules(): void {
    this.pageModulesService.getModules('contact').subscribe({
      next: (data) => {
        this.modules = data.map((module) => ({
          ...module,
          items: this.parseItems(module.itemsJson)
        }));
        this.hasModules = this.modules.length > 0;
      },
      error: () => {
        this.hasModules = false;
      }
    });
  }

  private parseItems(itemsJson?: string): string[] {
    if (!itemsJson) {
      return [];
    }
    try {
      const parsed = JSON.parse(itemsJson);
      if (Array.isArray(parsed)) {
        return parsed.map((item) => `${item}`);
      }
      return [];
    } catch {
      return [];
    }
  }

  async testApi(): Promise<void> {
    if (!this.apiUrl.trim()) {
      this.apiTestResult = {
        status: 'error',
        message: '请输入 API 地址'
      };
      return;
    }

    this.apiTestResult = {
      status: 'testing',
      message: '正在测试连接...'
    };

    const startTime = Date.now();

    try {
      const response = await fetch(this.apiUrl, {
        method: 'GET',
        mode: 'cors',
        signal: AbortSignal.timeout(10000)
      });

      const endTime = Date.now();
      const responseTime = endTime - startTime;

      if (response.ok) {
        this.apiTestResult = {
          status: 'success',
          message: `连接成功！状态码: ${response.status}`,
          responseTime
        };
      } else {
        this.apiTestResult = {
          status: 'error',
          message: `请求失败，状态码: ${response.status}`,
          responseTime
        };
      }
    } catch (error: any) {
      const endTime = Date.now();
      const responseTime = endTime - startTime;

      if (error.name === 'TimeoutError') {
        this.apiTestResult = {
          status: 'error',
          message: '请求超时（10秒）',
          responseTime
        };
      } else if (error.name === 'TypeError') {
        this.apiTestResult = {
          status: 'error',
          message: '无法连接到该地址（可能存在跨域限制）',
          responseTime
        };
      } else {
        this.apiTestResult = {
          status: 'error',
          message: `连接失败: ${error.message}`,
          responseTime
        };
      }
    }
  }

  async submitForm(): Promise<void> {
    if (!this.validateForm()) {
      return;
    }

    this.isSubmitting = true;
    this.submitSuccess = false;
    this.submitError = '';

    try {
      // 模拟提交到后端
      await new Promise(resolve => setTimeout(resolve, 1500));

      // 实际项目中应该调用后端 API
      // await this.http.post('/api/contact', this.form).toPromise();

      this.submitSuccess = true;
      this.resetForm();
    } catch (error: any) {
      this.submitError = '提交失败，请稍后重试';
    } finally {
      this.isSubmitting = false;
    }
  }

  validateForm(): boolean {
    if (!this.form.name.trim()) {
      this.submitError = '请输入姓名';
      return false;
    }
    if (!this.form.phone.trim()) {
      this.submitError = '请输入电话';
      return false;
    }
    if (!this.form.email.trim()) {
      this.submitError = '请输入邮箱';
      return false;
    }
    if (!this.isValidEmail(this.form.email)) {
      this.submitError = '请输入有效的邮箱地址';
      return false;
    }
    if (!this.form.message.trim()) {
      this.submitError = '请输入咨询内容';
      return false;
    }
    return true;
  }

  isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  resetForm(): void {
    this.form = {
      name: '',
      phone: '',
      email: '',
      company: '',
      message: ''
    };
  }
}
