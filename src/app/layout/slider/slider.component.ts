import { Component, ElementRef, EventEmitter, Output, ViewChild, AfterViewInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateService } from '@ngx-translate/core';
import { RouterLink } from '@angular/router';
import { NumerosComponent } from '../numeros/numeros.component';
import { ContadorComponent } from '../contador/contador.component';

@Component({
  selector: 'app-slider',
  standalone: true,
  imports: [CommonModule, NumerosComponent, ContadorComponent, RouterLink],
  templateUrl: './slider.component.html',
  styleUrls: ['./slider.component.css']
})
export class SliderComponent implements AfterViewInit, OnDestroy {
  @ViewChild('promoVideo') promoVideoRef!: ElementRef<HTMLVideoElement>;
  @Output() downloadReport = new EventEmitter<string>();

  readonly slideIndices = [0, 1];
  activeSlide = 0;
  selectedSlide = 0;
  isDippingOut = false;

  private autoplayTimer: ReturnType<typeof setInterval> | null = null;
  private swapTimer: ReturnType<typeof setTimeout> | null = null;
  private touchStartX: number | null = null;
  private touchStartY: number | null = null;
  private readonly autoplayIntervalMs = 6500;
  private readonly dipOutMs = 140;

  readonly threatVectors: string[] = [
    'Multi-Tbps Volumetric DDoS',
    'UDP & SYN Floods',
    'Carpet Bombing / Bit-and-Piece (all CIDR blocks)',
    'Application, API & Bot Attacks',
    'DNS Attacks',
  ];

  onDownloadReport(source: string): void {
    this.downloadReport.emit(source);
  }

  constructor(private translate: TranslateService) {}

  ngAfterViewInit(): void {
    const video = this.promoVideoRef.nativeElement;
    
    // Ensure video plays even if autoplay is blocked
    const playPromise = video.play();
    
    if (playPromise !== undefined) {
      playPromise.catch(error => {
        // Autoplay was prevented - show fallback or try again
        video.muted = true;
        video.play().catch(e => console.warn('Video play failed:', e));
      });
    }

    this.startAutoplay();
  }

  ngOnDestroy(): void {
    this.stopAutoplay();
    this.clearSwapTimer();
  }

  prevSlide(event?: Event): void {
    event?.preventDefault();
    this.goToSlide(this.selectedSlide - 1);
  }

  nextSlide(event?: Event): void {
    event?.preventDefault();
    this.goToSlide(this.selectedSlide + 1);
  }

  goToSlide(index: number, event?: Event): void {
    event?.preventDefault();
    const count = this.slideIndices.length;
    const target = ((index % count) + count) % count;

    if (target === this.selectedSlide) {
      return;
    }

    this.selectedSlide = target;
    this.resetAutoplay();
    this.clearSwapTimer();

    if (target === this.activeSlide) {
      this.isDippingOut = false;
      return;
    }

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      this.isDippingOut = false;
      this.activeSlide = target;
      return;
    }

    this.isDippingOut = true;
    this.swapTimer = setTimeout(() => {
      this.activeSlide = target;
      this.isDippingOut = false;
      this.swapTimer = null;
    }, this.dipOutMs);
  }

  onTouchStart(event: TouchEvent): void {
    this.touchStartX = event.touches[0]?.clientX ?? null;
    this.touchStartY = event.touches[0]?.clientY ?? null;
  }

  onTouchEnd(event: TouchEvent): void {
    if (this.touchStartX === null || this.touchStartY === null) {
      return;
    }
    const endX = event.changedTouches[0]?.clientX ?? this.touchStartX;
    const endY = event.changedTouches[0]?.clientY ?? this.touchStartY;
    const dx = endX - this.touchStartX;
    const dy = endY - this.touchStartY;
    this.touchStartX = null;
    this.touchStartY = null;

    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) {
        this.nextSlide();
      } else {
        this.prevSlide();
      }
    }
  }

  private startAutoplay(): void {
    if (this.autoplayTimer) {
      return;
    }
    this.autoplayTimer = setInterval(() => {
      this.goToSlide(this.selectedSlide + 1);
    }, this.autoplayIntervalMs);
  }

  private stopAutoplay(): void {
    if (this.autoplayTimer) {
      clearInterval(this.autoplayTimer);
      this.autoplayTimer = null;
    }
  }

  private resetAutoplay(): void {
    this.stopAutoplay();
    this.startAutoplay();
  }

  private clearSwapTimer(): void {
    if (this.swapTimer) {
      clearTimeout(this.swapTimer);
      this.swapTimer = null;
    }
  }

  useLanguage(language: string): void {
    this.translate.use(language);
  }
}