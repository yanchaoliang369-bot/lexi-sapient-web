import { AfterViewInit, Component, OnDestroy, OnInit } from '@angular/core';
import { PageModule, PageModulesService } from '../services/page-modules.service';

@Component({
  selector: 'app-about-page',
  templateUrl: './about-page.component.html',
  styleUrls: ['./about-page.component.scss']
})
export class AboutPageComponent implements OnInit, AfterViewInit, OnDestroy {
  private observer?: IntersectionObserver;
  reducedMotion = false;
  modules: PageModule[] = [];
  hasModules = false;

  values = [
    {
      icon: 'bi-shield-check',
      title: '合规为先',
      description: '以监管要求为基准，帮助企业在可控风险下推进创新。'
    },
    {
      icon: 'bi-people',
      title: '跨学科协作',
      description: '法律、技术、数据安全团队协同，确保方案可落地、可执行。'
    },
    {
      icon: 'bi-lightning',
      title: '高效交付',
      description: '以项目制方法论推进，强调节奏管理与关键节点闭环。'
    },
    {
      icon: 'bi-arrow-repeat',
      title: '持续陪伴',
      description: '备案完成后持续跟进迭代与运营合规更新。'
    }
  ];

  focusAreas = [
    '生成式 AI 备案全流程服务',
    '模型能力边界与风险评估',
    '数据治理与隐私保护',
    '内容安全机制与审核闭环',
    '监管沟通与反馈答复',
    '备案后持续合规运营'
  ];

  milestones = [
    {
      title: '启动与诊断',
      description: '梳理业务场景、模型能力与数据链路，形成合规诊断结论。'
    },
    {
      title: '材料与流程',
      description: '建立材料清单、合规模板与申报流程，确保材料一致性。'
    },
    {
      title: '申报与答复',
      description: '完成申报提交并跟进监管反馈，输出答复策略与材料迭代。'
    },
    {
      title: '运营与迭代',
      description: '备案完成后进入合规运营阶段，持续监测版本迭代与风险更新。'
    }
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
    this.pageModulesService.getModules('about').subscribe({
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
