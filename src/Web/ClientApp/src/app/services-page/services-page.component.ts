import { AfterViewInit, Component, OnDestroy, OnInit } from '@angular/core';
import { PageModule, PageModulesService } from '../services/page-modules.service';

@Component({
  selector: 'app-services-page',
  templateUrl: './services-page.component.html',
  styleUrls: ['./services-page.component.scss']
})
export class ServicesPageComponent implements OnInit, AfterViewInit, OnDestroy {
  private observer?: IntersectionObserver;
  reducedMotion = false;
  modules: PageModule[] = [];
  hasModules = false;

  services = [
    {
      icon: 'bi-shield-check',
      title: '模型备案全流程',
      description: '从合规诊断到申报提交，完整覆盖生成式 AI 备案流程',
      details: [
        '业务场景与模型能力梳理',
        '合规路径设计与风险评估',
        '材料准备与申报提交',
        '监管沟通与答复支持'
      ]
    },
    {
      icon: 'bi-file-earmark-lock',
      title: '数据与隐私合规',
      description: '数据来源审查、隐私评估与合规文档体系搭建',
      details: [
        '数据来源合法性审查',
        '隐私影响评估（PIA）',
        '数据治理体系搭建',
        '合规文档编制与维护'
      ]
    },
    {
      icon: 'bi-clipboard2-data',
      title: '材料准备与核验',
      description: '材料清单规划、模型说明与风险说明材料梳理',
      details: [
        '材料清单规划与模板',
        '模型说明文档编制',
        '风险说明材料梳理',
        '材料一致性核验'
      ]
    },
    {
      icon: 'bi-diagram-3',
      title: '模型风险评估',
      description: '能力边界、内容安全与可解释性评估建议',
      details: [
        '模型能力边界评估',
        '内容安全机制审查',
        '可解释性评估建议',
        '风险缓解措施设计'
      ]
    },
    {
      icon: 'bi-chat-square-dots',
      title: '监管沟通支持',
      description: '沟通答复策略、审查问题预案与全程跟进',
      details: [
        '监管政策解读',
        '沟通答复策略设计',
        '审查问题预案准备',
        '全程跟进与协调'
      ]
    },
    {
      icon: 'bi-infinity',
      title: '持续合规运营',
      description: '版本迭代、上线运营与持续监管策略支持',
      details: [
        '版本迭代合规评估',
        '上线运营合规监控',
        '持续监管策略更新',
        '合规培训与赋能'
      ]
    }
  ];

  solutions = [
    {
      title: '企业级生成式 AI 平台',
      description: '面向大模型平台的备案策略与运营合规框架搭建。为企业级AI平台提供从模型备案到持续运营的全链路合规服务。',
      tags: ['备案策略', '模型卡', '合规运营'],
      features: ['多模型统一管理', '合规档案建设', '运营监控体系']
    },
    {
      title: '垂直行业智能应用',
      description: '结合行业监管特性，提供可落地的合规方案与风险评估。针对金融、医疗、教育等行业的特殊监管要求，定制合规策略。',
      tags: ['行业合规', '风险评估', '场景治理'],
      features: ['行业监管适配', '场景风险评估', '定制化方案']
    },
    {
      title: '内容与知识服务平台',
      description: '针对内容生成场景，构建内容安全与审核闭环。为AIGC内容平台提供内容安全机制设计与审核体系搭建服务。',
      tags: ['内容安全', '审核机制', '数据治理'],
      features: ['内容安全策略', '审核机制设计', '数据合规治理']
    }
  ];

  processSteps = [
    {
      step: '01',
      title: '合规诊断',
      description: '梳理业务场景、模型能力、数据来源与用户路径，识别合规风险点。',
      duration: '1-2周'
    },
    {
      step: '02',
      title: '材料准备',
      description: '生成材料清单、模型说明、风险说明与合规要点，确保材料完整性。',
      duration: '2-3周'
    },
    {
      step: '03',
      title: '申报提交',
      description: '完成线上申报与材料提交，形成合规档案，跟踪申报进度。',
      duration: '1周'
    },
    {
      step: '04',
      title: '沟通答复',
      description: '跟进监管反馈，快速响应并优化材料，确保沟通高效。',
      duration: '2-4周'
    },
    {
      step: '05',
      title: '备案完成',
      description: '完成备案后交付运营合规建议与迭代支持，持续陪伴。',
      duration: '持续'
    }
  ];

  deliverables = [
    {
      title: '备案材料包',
      description: '材料清单、模型说明、风险说明与合规模板体系。'
    },
    {
      title: '合规评估报告',
      description: '模型能力边界、数据来源与内容安全的合规诊断结论。'
    },
    {
      title: '监管沟通方案',
      description: '答复策略、问题预案与沟通纪要，确保反馈闭环。'
    },
    {
      title: '运营合规指南',
      description: '版本迭代与上线运营阶段的持续合规建议与流程。'
    }
  ];

  engagementModels = [
    {
      icon: 'bi-clipboard-check',
      title: '项目制交付',
      description: '以里程碑为节点推进交付，适合首次备案与集中申报项目。'
    },
    {
      icon: 'bi-diagram-3',
      title: '驻场协作',
      description: '与团队并行协作，覆盖材料准备、流程沟通与现场答复。'
    },
    {
      icon: 'bi-infinity',
      title: '持续合规顾问',
      description: '长期顾问式服务，覆盖模型迭代、政策更新与运营合规。'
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
    this.pageModulesService.getModules('services').subscribe({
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
