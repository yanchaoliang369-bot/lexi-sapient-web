import { AfterViewInit, Component, OnDestroy, OnInit } from '@angular/core';
import { PageModule, PageModulesService } from '../services/page-modules.service';

@Component({
  selector: 'app-advantages-page',
  templateUrl: './advantages-page.component.html',
  styleUrls: ['./advantages-page.component.scss']
})
export class AdvantagesPageComponent implements OnInit, AfterViewInit, OnDestroy {
  private observer?: IntersectionObserver;
  reducedMotion = false;
  modules: PageModule[] = [];
  hasModules = false;

  advantages = [
    {
      icon: 'bi-people',
      title: '专业团队',
      description: '法律、技术、数据多学科协作团队联合交付',
      details: [
        '资深法律合规专家',
        'AI技术架构师',
        '数据安全工程师',
        '行业顾问团队'
      ]
    },
    {
      icon: 'bi-diagram-3',
      title: '合规体系化',
      description: '标准化方法论结合定制化合规策略',
      details: [
        '成熟的方法论体系',
        '可复用的合规模板',
        '定制化策略设计',
        '最佳实践积累'
      ]
    },
    {
      icon: 'bi-lightning',
      title: '高效协同',
      description: '材料、技术与业务多端协同缩短沟通周期',
      details: [
        '敏捷项目管理',
        '多端实时协作',
        '快速响应机制',
        '透明进度追踪'
      ]
    },
    {
      icon: 'bi-heart',
      title: '持续陪伴',
      description: '备案后持续合规运营与版本更新支持',
      details: [
        '长期合规顾问',
        '版本迭代支持',
        '政策动态跟踪',
        '合规培训赋能'
      ]
    }
  ];

  teamMembers = [
    {
      role: '法律合规专家',
      description: '深耕科技法律领域，熟悉AI监管政策与合规要求',
      icon: 'bi-briefcase'
    },
    {
      role: 'AI技术架构师',
      description: '具备大模型开发经验，理解模型能力边界与技术实现',
      icon: 'bi-cpu'
    },
    {
      role: '数据安全工程师',
      description: '专注数据治理与隐私保护，确保数据合规',
      icon: 'bi-shield-lock'
    },
    {
      role: '行业顾问',
      description: '深入了解垂直行业监管特性，提供定制化建议',
      icon: 'bi-building'
    }
  ];

  stats = [
    { value: '100+', label: '服务企业' },
    { value: '98%', label: '备案成功率' },
    { value: '30+', label: '行业覆盖' },
    { value: '7×24', label: '响应支持' }
  ];

  certifications = [
    '国家高新技术企业',
    'ISO 27001 信息安全认证',
    '数据安全管理体系认证',
    '法律服务行业资质'
  ];

  constructor(private pageModulesService: PageModulesService) {}

  ngOnInit(): void {
    this.reducedMotion = this.prefersReducedMotion();
    this.loadModules();
  }

  ngAfterViewInit(): void {
    this.initRevealObserver();
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  private prefersReducedMotion(): boolean {
    return typeof window !== 'undefined'
      && typeof window.matchMedia === 'function'
      && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  private initRevealObserver(): void {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      return;
    }

    const elements = Array.from(document.querySelectorAll('.reveal'));
    if (elements.length === 0) {
      return;
    }

    if (this.reducedMotion) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return;
    }

    if (typeof window.IntersectionObserver === 'undefined') {
      elements.forEach((element) => element.classList.add('is-visible'));
      return;
    }

    this.observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          this.observer?.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      rootMargin: '0px 0px -10% 0px',
      threshold: 0.15
    });

    elements.forEach((element) => this.observer?.observe(element));
  }

  private loadModules(): void {
    this.pageModulesService.getModules('advantages').subscribe({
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
}
