import { AfterViewInit, Component, ElementRef, Inject, NgZone, OnDestroy, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser, NgFor, NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';
import { QuoteOrderComponent } from '../../layout/quote-order/quote-order.component';
import { MenuComponent } from '../../layout/menu/menu.component';
import { Ad2Component } from '../../layout/ad2/ad2.component';
import { RodapeComponent } from '../../layout/rodape/rodape.component';

type Stat = { target: number; current: number; suffix: string; label: string; icon: string; format?: 'comma' };
type Cable = { y: number; opacity: number; speed: number };
type Pulse = { y: number; left: number; delay: number; duration: number; len: number; size: number; opacity: number; drift: number };
type GlassPiece = {
  x: number;
  y: number;
  w: number;
  h: number;
  r: number;
  rot: number;
  depth: number;
  dur: number;
  delay: number;
  variant: 'prism' | 'slab' | 'accent' | 'deep';
};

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
  glassPieces: GlassPiece[] = [
    { x: 3,  y: 8,  w: 132, h: 132, r: 28, rot: -14, depth: 0.9,  dur: 9.5,  delay: -1.2, variant: 'prism' },
    { x: 24, y: 4,  w: 156, h: 48,  r: 22, rot: 11,  depth: 0.5,  dur: 11.5, delay: -4.0, variant: 'slab' },
    { x: 6,  y: 66, w: 76,  h: 76,  r: 20, rot: 22,  depth: 1.15, dur: 8.2,  delay: -2.6, variant: 'accent' },
    { x: 17, y: 80, w: 168, h: 64,  r: 22, rot: -8,  depth: 0.65, dur: 12.2, delay: -5.4, variant: 'slab' },
    { x: 43, y: 18, w: 112, h: 112, r: 26, rot: 16,  depth: 0.35, dur: 13.5, delay: -3.1, variant: 'deep' },
    { x: 47, y: 76, w: 68,  h: 68,  r: 18, rot: -19, depth: 0.85, dur: 9.0,  delay: -6.2, variant: 'accent' },
    { x: 67, y: 6,  w: 174, h: 110, r: 30, rot: 10,  depth: 0.75, dur: 10.8, delay: -2.0, variant: 'prism' },
    { x: 88, y: 14, w: 94,  h: 94,  r: 24, rot: -18, depth: 1.25, dur: 8.6,  delay: -4.8, variant: 'accent' },
    { x: 59, y: 44, w: 148, h: 148, r: 32, rot: -10, depth: 0.4,  dur: 14.0, delay: -7.1, variant: 'deep' },
    { x: 90, y: 52, w: 76,  h: 152, r: 28, rot: 14,  depth: 1.0,  dur: 10.2, delay: -1.8, variant: 'slab' },
    { x: 71, y: 78, w: 190, h: 74,  r: 24, rot: -11, depth: 0.82, dur: 11.8, delay: -3.7, variant: 'prism' },
  ];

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
  private heroRafId?: number;
  private heroCleanup?: () => void;

  constructor(
    private el: ElementRef<HTMLElement>,
    private ngZone: NgZone,
    @Inject(PLATFORM_ID) private platformId: object
  ) {}

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.initHeroInteraction();
    }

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

  private initHeroInteraction(): void {
    const hero = this.el.nativeElement.querySelector('.c2e-hero') as HTMLElement | null;
    if (!hero) return;

    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    this.ngZone.runOutsideAngular(() => {
      let targetX = 0;
      let targetY = 0;
      let currentX = 0;
      let currentY = 0;
      let targetMx = 72;
      let targetMy = 38;
      let currentMx = 72;
      let currentMy = 38;
      let active = false;

      const render = () => {
        const ease = active ? 0.1 : 0.06;
        currentX += (targetX - currentX) * ease;
        currentY += (targetY - currentY) * ease;
        currentMx += (targetMx - currentMx) * ease;
        currentMy += (targetMy - currentMy) * ease;

        hero.style.setProperty('--hx', currentX.toFixed(4));
        hero.style.setProperty('--hy', currentY.toFixed(4));
        hero.style.setProperty('--mx', `${currentMx.toFixed(2)}%`);
        hero.style.setProperty('--my', `${currentMy.toFixed(2)}%`);

        const settled =
          !active &&
          Math.abs(targetX - currentX) < 0.001 &&
          Math.abs(targetY - currentY) < 0.001 &&
          Math.abs(targetMx - currentMx) < 0.05 &&
          Math.abs(targetMy - currentMy) < 0.05;

        if (settled) {
          this.heroRafId = undefined;
          return;
        }
        this.heroRafId = requestAnimationFrame(render);
      };

      const startLoop = () => {
        if (this.heroRafId === undefined) {
          this.heroRafId = requestAnimationFrame(render);
        }
      };

      const onPointerMove = (e: PointerEvent) => {
        const rect = hero.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
        targetX = (nx - 0.5) * 2;
        targetY = (ny - 0.5) * 2;
        targetMx = nx * 100;
        targetMy = ny * 100;
        if (!active) {
          active = true;
          hero.classList.add('c2e-hero-interactive');
        }
        startLoop();
      };

      const onPointerLeave = () => {
        active = false;
        targetX = 0;
        targetY = 0;
        targetMx = 72;
        targetMy = 38;
        hero.classList.remove('c2e-hero-interactive');
        startLoop();
      };

      hero.addEventListener('pointermove', onPointerMove, { passive: true });
      hero.addEventListener('pointerleave', onPointerLeave, { passive: true });

      this.heroCleanup = () => {
        hero.removeEventListener('pointermove', onPointerMove);
        hero.removeEventListener('pointerleave', onPointerLeave);
      };
    });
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
    if (this.heroRafId !== undefined) {
      cancelAnimationFrame(this.heroRafId);
    }
    this.heroCleanup?.();
  }
}
