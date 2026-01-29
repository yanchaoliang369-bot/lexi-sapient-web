import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { trigger, state, style, transition, animate } from '@angular/animations';

interface Message {
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

interface ChatRequest {
  message: string;
  sessionId?: string;
}

interface ChatResponse {
  message: string;
  sessionId?: string;
}

@Component({
  selector: 'app-chat-widget',
  templateUrl: './chat-widget.component.html',
  styleUrls: ['./chat-widget.component.scss'],
  animations: [
    trigger('slideUp', [
      state('closed', style({
        transform: 'translateY(100%)',
        opacity: 0
      })),
      state('open', style({
        transform: 'translateY(0)',
        opacity: 1
      })),
      transition('closed <=> open', animate('300ms ease-in-out'))
    ]),
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(10px)' }),
        animate('300ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ])
  ]
})
export class ChatWidgetComponent implements OnInit {
  @ViewChild('messageContainer', { static: false }) messageContainer!: ElementRef;
  @ViewChild('messageInput', { static: false }) messageInput!: ElementRef;

  isOpen = false;
  messages: Message[] = [];
  userMessage = '';
  isLoading = false;
  sessionId = '';

  constructor(private http: HttpClient) {}

  // 常见问题库（作为备用）
  faqDatabase: { [key: string]: string } = {
    '备案': '生成式人工智能模型备案是依据国家相关法规，对模型与应用场景进行合规登记与审查的过程。我们提供从诊断到提交的全流程备案服务。',
    '流程': '备案流程通常包括：1. 合规诊断 2. 材料准备 3. 申报提交 4. 沟通答复 5. 备案完成。',
    '材料': '常见材料包括：企业资质证明、模型说明与能力边界、数据来源与治理说明、内容安全机制、用户协议与隐私政策等。',
    '周期': '备案周期视项目复杂度与材料完善度而定，一般采用项目制推进，我们会提供清晰的阶段计划。',
    '费用': '服务费用依据业务场景、模型规模与服务范围制定，支持基础备案、合规咨询与持续运营多种方案。',
    '合规': '合规重点包括数据来源合法性、内容安全与审核机制、隐私保护、模型可解释性与风险控制。',
    '数据': '我们提供数据治理评估与数据卡/模型卡文档支持，确保数据与模型符合监管要求。',
    '监管': '我们提供监管沟通与反馈答复支持，帮助企业高效完成沟通闭环。',
    '联系': '您可以通过邮箱 IntelligenceDaily@163.com 或电话 400-888-XXXX 联系我们，也可在本窗口直接咨询。',
    '公司': '法科智情（Lexi Sapient）专注于人工智能模型备案与深度科技合规，提供法律与技术协同的合规服务。',
    '服务': '服务涵盖备案全流程、风险评估、合规咨询、材料准备与持续合规运营支持。'
  };

  // 问候语和默认回复
  greetings = ['你好', '您好', 'hello', 'hi', '在吗', '咨询'];
  defaultReplies = [
    '您好！我是法科智情（Lexi Sapient）的智能客服，很高兴为您服务。我可以帮您解答关于生成式AI备案、合规咨询等方面的问题。',
    '请问您想了解哪方面的信息？我可以为您介绍备案流程、材料准备、合规要点与服务方案。'
  ];

  ngOnInit(): void {
    this.sessionId = this.getOrCreateSessionId();
    // 初始化欢迎消息
    this.addBotMessage('您好！我是法科智情（Lexi Sapient）的智能客服助手。我可以为您解答关于生成式AI备案、合规咨询等方面的问题。请问有什么可以帮助您的吗？');
  }

  toggleChat(): void {
    this.isOpen = !this.isOpen;
    if (this.isOpen) {
      setTimeout(() => {
        this.scrollToBottom();
        if (this.messageInput) {
          this.messageInput.nativeElement.focus();
        }
      }, 100);
    }
  }

  sendMessage(): void {
    if (!this.userMessage.trim() || this.isLoading) {
      return;
    }

    const message = this.userMessage.trim();
    this.addUserMessage(message);
    this.userMessage = '';
    this.isLoading = true;

    // 调用后端API
    const request: ChatRequest = { message, sessionId: this.sessionId };
    this.http.post<ChatResponse>('/api/Chat', request).subscribe({
      next: (response) => {
        this.isLoading = false;
        if (response.sessionId && response.sessionId !== this.sessionId) {
          this.sessionId = response.sessionId;
          this.persistSessionId(this.sessionId);
        }
        this.addBotMessage(response.message);
      },
      error: (error) => {
        this.isLoading = false;
        // 如果API调用失败，使用本地处理
        this.processUserMessage(message);
      }
    });
  }

  private processUserMessage(message: string): void {
    const lowerMessage = message.toLowerCase();

    // 检查是否是问候语
    if (this.greetings.some(greeting => lowerMessage.includes(greeting.toLowerCase()))) {
      this.addBotMessage(this.defaultReplies[0]);
      return;
    }

    // 检查FAQ数据库
    for (const [keyword, answer] of Object.entries(this.faqDatabase)) {
      if (lowerMessage.includes(keyword.toLowerCase())) {
        this.addBotMessage(answer);
        return;
      }
    }

    // 默认回复
    this.addBotMessage('感谢您的咨询！关于您的问题，建议您选择以下快捷内容：\n1. 备案流程：回复"流程"\n2. 所需材料：回复"材料"\n3. 服务费用：回复"费用"\n4. 联系方式：回复"联系"\n\n您也可以直接描述业务场景，我会尽力给出合规建议。');
  }

  private addUserMessage(text: string): void {
    this.messages.push({
      text,
      sender: 'user',
      timestamp: new Date()
    });
    this.scrollToBottom();
  }

  private addBotMessage(text: string): void {
    this.messages.push({
      text,
      sender: 'bot',
      timestamp: new Date()
    });
    this.scrollToBottom();
  }

  private scrollToBottom(): void {
    setTimeout(() => {
      if (this.messageContainer) {
        const container = this.messageContainer.nativeElement;
        container.scrollTop = container.scrollHeight;
      }
    }, 100);
  }

  onKeyPress(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.sendMessage();
    }
  }

  getQuickQuestions(): string[] {
    return ['备案流程', '所需材料', '合规要点', '服务费用'];
  }

  selectQuickQuestion(question: string): void {
    this.userMessage = question;
    this.sendMessage();
  }

  private getOrCreateSessionId(): string {
    if (typeof window === 'undefined') {
      return this.generateSessionId();
    }

    const cached = window.localStorage.getItem('chatSessionId');
    if (cached) {
      return cached;
    }

    const sessionId = this.generateSessionId();
    this.persistSessionId(sessionId);
    return sessionId;
  }

  private persistSessionId(sessionId: string): void {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('chatSessionId', sessionId);
    }
  }

  private generateSessionId(): string {
    if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
      return crypto.randomUUID().replace(/-/g, '');
    }

    return Math.random().toString(36).slice(2) + Date.now().toString(36);
  }
}
