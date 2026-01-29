import { AfterViewInit, Component, OnDestroy, OnInit } from '@angular/core';
import { PageModule, PageModulesService } from '../services/page-modules.service';

@Component({
  selector: 'app-whitepaper-page',
  templateUrl: './whitepaper-page.component.html',
  styleUrls: ['./whitepaper-page.component.scss']
})
export class WhitepaperPageComponent implements OnInit, AfterViewInit, OnDestroy {
  private observer?: IntersectionObserver;
  reducedMotion = false;
  modules: PageModule[] = [];
  hasModules = false;

  modelModes = [
    {
      title: '自主构建基础大模型',
      description: '从零开始训练，门槛极高，需要强算力与技术人才。',
      fit: '适配头部科技企业或科研机构'
    },
    {
      title: '建立行业大模型',
      description: '基于基础大模型进行 fine-tuning，融合行业 know-how 与私有数据。',
      fit: '适配垂直领域数字化转型企业'
    },
    {
      title: '开发 AI 应用产品',
      description: '直接调用大模型 API 能力，成本低、落地快、聚焦场景。',
      fit: '适配应用开发者与创新型企业'
    }
  ];

  keyFeatures = [
    '规模巨大：参数量通常达到数十亿甚至更高',
    '通用性强：可适配多种任务、场景与应用',
    '涌现能力：训练规模提升后出现超预期能力'
  ];

  processSteps = [
    {
      step: '01',
      title: '准备与预检',
      description: '企业合规自评、自研模型说明、数据来源梳理。'
    },
    {
      step: '02',
      title: '属地初审',
      description: '线下提交安全评估，属地网信部门初审，合规与技术复核。'
    },
    {
      step: '03',
      title: '中央复审',
      description: '国家网信办审查，技术与安全双重核验，多部门联合会审。'
    },
    {
      step: '04',
      title: '结果反馈',
      description: '通过下发备案编号，未通过则反馈整改再报。'
    }
  ];

  complianceElements = [
    '平台运营合规',
    '内容安全',
    '算法与模型合规',
    '数据合规与隐私',
    '技术安全',
    '组织治理合规'
  ];

  materialChecklist = [
    '备案申请表',
    '安全评估报告',
    '模型服务协议',
    '数据来源说明',
    '关键流程说明',
    '评估测试结果'
  ];

  safetyMetrics = [
    '敏感问题误答率 ≤5%',
    '正常问题拒答率 ≤5%',
    '内容输出合规率 ≥90%',
    '人工抽检合格率 ≥96%',
    '技术检测合格率 ≥98%'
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
    this.pageModulesService.getModules('whitepaper').subscribe({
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
