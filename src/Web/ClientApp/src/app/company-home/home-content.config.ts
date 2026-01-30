export type SectionLayoutType = 'grid' | 'split' | 'tabs' | 'logo-wall' | 'list' | 'resource-links' | 'carousel' | 'feature-cards';

export interface LinkItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface BrandInfo {
  logo?: string;
  nameCn: string;
  nameEn?: string;
  tagline?: string;
  href?: string;
}

export interface NavChild {
  label: string;
  description?: string;
  href: string;
  tag?: string;
}

export interface NavGroup {
  title?: string;
  items: NavChild[];
}

export interface NavItem {
  label: string;
  href?: string;
  children?: NavChild[];
  mega?: NavGroup[];
  isMore?: boolean;
}

export interface HeaderAction {
  type: 'search' | 'user' | 'lang';
  label?: string;
  icon?: string;
  href?: string;
}

export interface HeaderConfig {
  brand: BrandInfo;
  nav: NavItem[];
  actions: HeaderAction[];
}

export interface HeroSlide {
  eyebrow?: string;
  badges?: string[];
  title: string;
  subtitle?: string;
  description?: string;
  cta?: LinkItem;
  ctaSecondary?: LinkItem;
  visual?: {
    image?: string;
    alt?: string;
    bgClass?: string;
  };
}

export interface HeroConfig {
  autoPlay?: boolean;
  interval?: number;
  slides: HeroSlide[];
  showDots?: boolean;
}

export interface QuickLinkItem {
  title: string;
  description: string;
  href: string;
  icon?: string;
}

export interface SectionConfig {
  id?: string;
  title: string;
  description?: string;
  moreLink?: LinkItem;
  type: SectionLayoutType;
  items: any[];
  layout?: {
    columns?: number;
    reversed?: boolean;
  };
}

export interface FloatingSidebarItem {
  label: string;
  icon?: string;
  href?: string;
}

export interface FloatingSidebarConfig {
  items: FloatingSidebarItem[];
}

export interface FooterColumn {
  title: string;
  links: LinkItem[];
}

export interface FooterConfig {
  brand?: BrandInfo;
  columns: FooterColumn[];
  bottom: {
    copyright: string;
    records?: string[];
  };
}

export interface HomeContentConfig {
  header: HeaderConfig;
  hero: HeroConfig;
  quickLinks: QuickLinkItem[];
  sections: SectionConfig[];
  floatingSidebar: FloatingSidebarConfig;
  footer: FooterConfig;
}

export const homeContent: HomeContentConfig = {
  header: {
    brand: {
      logo: 'assets/images/lexi-sapient-logo.png',
      nameCn: '法科智情',
      nameEn: 'Lexi Sapient',
      tagline: '生成式AI备案与科技合规',
      href: '/'
    },
    nav: [
      { label: '首页', href: '/' },
      {
        label: '解决方案',
        children: [
          { label: '模型备案全流程', description: '诊断-材料-答复-完成', href: '/services' },
          { label: '数据与隐私合规', description: '数据来源审查与隐私评估', href: '/services' },
          { label: '持续合规运营', description: '上线运营与版本更新支持', href: '/services' }
        ]
      },
      {
        label: '行业场景',
        mega: [
          {
            title: '行业覆盖',
            items: [
              { label: '金融与保险', href: '/services', tag: '热门' },
              { label: '医疗健康', href: '/services' },
              { label: '教育培训', href: '/services' },
              { label: '媒体与内容平台', href: '/services' },
              { label: '制造与供应链', href: '/services' },
              { label: '政务与公共服务', href: '/services' }
            ]
          },
          {
            title: '应用类型',
            items: [
              { label: '企业级生成式AI平台', href: '/services' },
              { label: '垂直行业智能应用', href: '/services' },
              { label: '内容与知识服务平台', href: '/services' }
            ]
          }
        ]
      },
      {
        label: '知识中心',
        children: [
          { label: '备案知识/白皮书', href: '/whitepaper' },
          { label: '蓝皮书', href: 'https://mp.weixin.qq.com/s/9S4hW1HDUmuAkOrRuhVgIg', description: '生成式AI服务备案指南', tag: '蓝皮书' }
        ]
      },
      { label: '关于我们', href: '/about' },
      { label: '联系我们', href: '/contact' },
      { label: '管理后台', href: '/admin' },
      {
        label: '更多',
        isMore: true,
        children: [
          { label: '预约咨询', href: '/contact' },
          { label: '我们的优势', href: '/advantages' },
          { label: '备案常见问题', href: '/whitepaper' }
        ]
      }
    ],
    actions: [
      { type: 'search', label: '搜索', icon: 'bi-search', href: '/search' },
      { type: 'user', label: '账号', icon: 'bi-person', href: '/account' },
      { type: 'lang', label: '中文', icon: 'bi-translate', href: '/lang' }
    ]
  },
  hero: {
    autoPlay: true,
    interval: 6000,
    showDots: true,
    slides: [
      {
        badges: ['生成式AI备案', '科技合规智库', '全流程交付'],
        title: '法科智情',
        subtitle: 'Lexi Sapient · 生成式人工智能备案与科技合规智库',
        description: '我们专注于生成式人工智能模型备案与深度科技合规，帮助企业以合规为底座安全落地AI能力，在创新与监管之间构建可信、可持续的增长路径。',
        cta: { label: '查看服务', href: '/services' },
        ctaSecondary: { label: '预约咨询', href: '/contact' },
        visual: { bgClass: 'visual-1' }
      },
      {
        eyebrow: '智库成果',
        title: '《生成式人工智能服务合规备案指南》蓝皮书',
        subtitle: '70 页合规指南，覆盖流程、材料要点与常见问题',
        cta: { label: '查看蓝皮书', href: 'https://mp.weixin.qq.com/s/9S4hW1HDUmuAkOrRuhVgIg', external: true },
        visual: { bgClass: 'visual-2' }
      }
    ]
  },
  quickLinks: [
    { title: '6', description: '服务模块', href: '/services', icon: 'bi-grid-3x3-gap' },
    { title: '5', description: '备案阶段', href: '/services', icon: 'bi-clipboard2-check' },
    { title: '3', description: '合规把关', href: '/services', icon: 'bi-shield-check' }
  ],
  sections: [
    {
      id: 'feature-cards',
      title: '',
      type: 'feature-cards',
      items: [
        {
          title: '备案全流程',
          bullets: [
            '场景诊断与合规路径设计',
            '材料准备与风险核验',
            '申报提交与沟通答复'
          ]
        },
        {
          title: '合规交付体系',
          description: '三道把关：法律审查、技术评估、数据安全。',
          tags: ['模型卡', '数据卡', '内容安全']
        },
        {
          title: '持续合规运营',
          description: '备案完成后，提供版本迭代与持续监管策略支持。'
        }
      ]
    },
    {
      id: 'services',
      title: '核心服务',
      description: '生成式AI备案与科技合规服务矩阵',
      moreLink: { label: '查看全部服务', href: '/services' },
      type: 'grid',
      layout: { columns: 3 },
      items: [
        { title: '模型备案全流程', description: '合规诊断、材料准备、申报答复、完成交付', icon: 'bi-shield-check' },
        { title: '数据与隐私合规', description: '数据来源审查、隐私评估与合规文档体系', icon: 'bi-file-earmark-lock' },
        { title: '材料准备与核验', description: '材料清单规划、模型说明与风险说明梳理', icon: 'bi-clipboard-data' },
        { title: '模型风险评估', description: '能力边界、内容安全与可解释性评估建议', icon: 'bi-activity' },
        { title: '监管沟通支持', description: '沟通答复策略、审查问题预案与全程跟进', icon: 'bi-chat-square-dots' },
        { title: '持续合规运营', description: '上线运营与版本迭代的合规策略支持', icon: 'bi-infinity' }
      ]
    },
    {
      id: 'about',
      title: '关于我们',
      description: '法科智情 Lexi Sapient',
      type: 'split',
      layout: { reversed: false },
      items: [
        {
          eyebrow: '使命愿景',
          title: '以法科之智，驾驭智能之情',
          body: [
            '打破法律与技术壁垒，以数字赋能法治，以法治促进数字。',
            '专注生成式AI模型备案与深度科技合规，帮助企业稳健落地。'
          ],
          bullets: ['生成式AI备案全链路', '合规策略与风险评估', '数据治理与内容安全']
        },
        {
          panelTitle: '服务定位',
          bullets: [
            '面向企业级模型与平台的合规落地方案',
            '监管沟通、材料准备、备案答复一体化',
            '备案后持续运营与合规更新支持'
          ]
        }
      ]
    },
    {
      id: 'solutions',
      title: '行业解决方案',
      description: '面向行业场景的合规路径设计',
      type: 'tabs',
      items: [
        {
          label: '行业覆盖',
          items: ['金融与保险', '医疗健康', '教育培训', '媒体与内容平台', '制造与供应链', '政务与公共服务']
        },
        {
          label: '应用类型',
          items: ['企业级生成式AI平台', '垂直行业智能应用', '内容与知识服务平台']
        }
      ]
    },
    {
      id: 'resources',
      title: '资源与资讯',
      description: '备案知识、白皮书与新闻',
      type: 'list',
      items: [
        { title: '备案知识/白皮书', href: '/whitepaper', badge: '知识' },
        { title: '生成式AI服务备案指南蓝皮书', href: 'https://mp.weixin.qq.com/s/9S4hW1HDUmuAkOrRuhVgIg', badge: '蓝皮书', external: true },
        { title: '备案常见问题', href: '/whitepaper', badge: 'FAQ' }
      ]
    }
  ],
  floatingSidebar: {
    items: [
      { label: '售前咨询', icon: 'bi-headset', href: '/contact' },
      { label: '预约演示', icon: 'bi-calendar-event', href: '/contact' },
      { label: '返回顶部', icon: 'bi-arrow-up', href: '#home' }
    ]
  },
  footer: {
    brand: {
      nameCn: '法科智情',
      nameEn: 'Lexi Sapient',
      tagline: '生成式人工智能备案与科技合规',
      logo: 'assets/images/lexi-sapient-logo.png'
    },
    columns: [
      {
        title: '产品与服务',
        links: [
          { label: '模型备案全流程', href: '/services' },
          { label: '数据与隐私合规', href: '/services' },
          { label: '持续合规运营', href: '/services' }
        ]
      },
      {
        title: '行业方案',
        links: [
          { label: '金融与保险', href: '/services' },
          { label: '医疗健康', href: '/services' },
          { label: '教育培训', href: '/services' }
        ]
      },
      {
        title: '资源中心',
        links: [
          { label: '备案知识/白皮书', href: '/whitepaper' },
          { label: '蓝皮书', href: 'https://mp.weixin.qq.com/s/9S4hW1HDUmuAkOrRuhVgIg', external: true },
          { label: '备案常见问题', href: '/whitepaper' }
        ]
      },
      {
        title: '关于',
        links: [
          { label: '关于我们', href: '/about' },
          { label: '联系我们', href: '/contact' }
        ]
      }
    ],
    bottom: {
      copyright: '© 2025 法科智情信息技术有限公司 版权所有',
      records: ['京ICP备20251527XX号-4', '京公网安备310112020218XX号']
    }
  }
};

export const sharedHeaderConfig = homeContent.header;
