import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { HeroConfig } from '../../home-content.config';

@Component({
  selector: 'app-hero-slider',
  templateUrl: './hero-slider.component.html',
  styleUrls: ['./hero-slider.component.scss']
})
export class HeroSliderComponent implements OnInit, OnDestroy {
  @Input() hero!: HeroConfig;

  activeIndex = 0;
  private timer?: any;

  ngOnInit(): void {
    this.startAuto();
  }

  ngOnDestroy(): void {
    this.clearTimer();
  }

  next(): void {
    this.activeIndex = (this.activeIndex + 1) % this.hero.slides.length;
    this.restartAuto();
  }

  prev(): void {
    this.activeIndex = (this.activeIndex - 1 + this.hero.slides.length) % this.hero.slides.length;
    this.restartAuto();
  }

  goTo(index: number): void {
    this.activeIndex = index;
    this.restartAuto();
  }

  private startAuto(): void {
    if (!this.hero?.autoPlay || this.hero.slides.length <= 1) {
      return;
    }
    this.timer = setInterval(() => this.next(), this.hero.interval || 6000);
  }

  private restartAuto(): void {
    this.clearTimer();
    this.startAuto();
  }

  private clearTimer(): void {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = undefined;
    }
  }
}
