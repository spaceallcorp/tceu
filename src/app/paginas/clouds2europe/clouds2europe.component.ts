import { AfterViewInit, Component, ElementRef, OnDestroy } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';
import { QuoteOrderComponent } from '../../layout/quote-order/quote-order.component';
import { MenuComponent } from '../../layout/menu/menu.component';
import { Ad2Component } from '../../layout/ad2/ad2.component';
import { RodapeComponent } from '../../layout/rodape/rodape.component';

type Stat = { target: number; current: number; suffix: string; label: string; icon: string; format?: 'comma' };
type Cable = { y: number; opacity: number; speed: number };
type Pulse = { y: number; left: number; delay: number; duration: number; len: number; size: number; opacity: number; drift: number };

function seeded(i: number): number {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

const CABLE_YS = [16, 32, 48, 64, 80];

@Component({
  selector: 'app-clouds2europe',
  imports: [NgFor, NgIf, RouterLink, QuoteOrderComponent, MenuComponent, Ad2Component, RodapeComponent],
  templateUrl: './clouds2europe.component.html',
  styleUrl: './clouds2europe.component.css'
})
export class Clouds2europeComponent implements AfterViewInit, OnDestroy {
  stats: Stat[] = [
    { target: 0, current: 0, suffix: '€', label: 'egress fees on your data', icon: 'bolt' },
    { target: 88000, current: 0, suffix: 'km', label: 'backbone, subsea + terrestrial', icon: 'world', format: 'comma' },
    { target: 30, current: 0, suffix: '+', label: 'PoPs across 3 continents', icon: 'location' },
    { target: 4, current: 0, suffix: '', label: 'sovereign fabrics', icon: 'thumbnails' },
  ];

  cables: Cable[] = CABLE_YS.map((y, i) => ({
    y,
    opacity: 0.12 + seeded(i + 7) * 0.1,
    speed: 14 + seeded(i + 17) * 8,
  }));

  drops: Pulse[] = Array.from({ length: 24 }, (_, i) => {
    const lane = i % CABLE_YS.length;
    const slot = Math.floor(i / CABLE_YS.length);
    const r1 = seeded(i + 1);
    const r2 = seeded(i + 29);
    const r3 = seeded(i + 53);
    const r4 = seeded(i + 77);
    const r5 = seeded(i + 101);
    const left = -25 + (slot * 24) + r1 * 14;
    const duration = 6.5 + r4 * 4.5;
    return {
      y: CABLE_YS[lane] + (r2 - 0.5) * 1.2,
      left,
      delay: -(r3 * duration), // negative: already flowing on load
      duration,
      len: 70 + r5 * 80,
      size: 2.8 + seeded(i + 131) * 1.8,
      opacity: 0.35 + seeded(i + 149) * 0.4,
      drift: (seeded(i + 167) - 0.5) * 8,
    };
  });

  private observer?: IntersectionObserver;
  private animated = false;

  constructor(private el: ElementRef<HTMLElement>) {}

  ngAfterViewInit(): void {
    const section = this.el.nativeElement.querySelector('.c2e-stats');
    if (!section || typeof IntersectionObserver === 'undefined') {
      this.stats.forEach((s) => (s.current = s.target));
      return;
    }
    this.observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !this.animated) {
          this.animated = true;
          this.animate();
          this.observer?.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    this.observer.observe(section);
  }

  animate(): void {
    const duration = 1800;
    const start = performance.now();
    const step = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      this.stats.forEach((s) => (s.current = Math.round(s.target * ease)));
      if (p < 1) {
        requestAnimationFrame(step);
      } else {
        this.stats.forEach((s) => (s.current = s.target));
      }
    };
    requestAnimationFrame(step);
  }

  formatValue(s: Stat): string {
    if (s.format === 'comma') return s.current.toLocaleString('en-US');
    return String(s.current);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
