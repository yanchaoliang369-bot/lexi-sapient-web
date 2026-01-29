import { Component } from '@angular/core';
import { trigger, state, style, animate, transition } from '@angular/animations';

@Component({
  selector: 'app-side-actions',
  templateUrl: './side-actions.component.html',
  styleUrls: ['./side-actions.component.scss'],
  animations: [
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'scale(0.8)' }),
        animate('0.3s ease-out', style({ opacity: 1, transform: 'scale(1)' }))
      ]),
      transition(':leave', [
        animate('0.2s ease-in', style({ opacity: 0, transform: 'scale(0.8)' }))
      ])
    ]),
    trigger('slideIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('0.3s ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ]),
      transition(':leave', [
        animate('0.2s ease-in', style({ opacity: 0, transform: 'translateY(20px)' }))
      ])
    ])
  ]
})
export class SideActionsComponent {
  showPhoneModal: boolean = false;
  showWechatModal: boolean = false;

  phoneNumber: string = '18210202712';

  openPhoneModal(): void {
    this.showPhoneModal = true;
    this.showWechatModal = false;
  }

  openWechatModal(): void {
    this.showWechatModal = true;
    this.showPhoneModal = false;
  }

  closeModals(): void {
    this.showPhoneModal = false;
    this.showWechatModal = false;
  }

  copyPhoneNumber(): void {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(this.phoneNumber).then(() => {
        // 可以添加复制成功的提示
      });
    }
  }

  callPhone(): void {
    window.location.href = `tel:${this.phoneNumber}`;
  }
}
