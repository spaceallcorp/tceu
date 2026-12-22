import { Component, OnDestroy, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface PromoSlide {
  id: string;
  eyebrow: string;
  logo?: string;
  logoAlt?: string;
  title: string;
  description?: string;
  bullets?: string[];
  ctaLabel: string;
  route?: string;
  href?: string;
  image: string;
  imageAlt: string;
}

@Component({
  selector: 'app-slideshow',
  imports: [RouterLink],
  templateUrl: './slideshow.component.html',
  styleUrl: './slideshow.component.css'
})
export class SlideshowComponent implements OnInit, OnDestroy {
  activeIndex = 0;

  private autoplayTimer: ReturnType<typeof setInterval> | null = null;
  private readonly autoplayIntervalMs = 5500;
  private touchStartX: number | null = null;
  private touchStartY: number | null = null;

  get prevIndex(): number {
    return (this.activeIndex - 1 + this.slides.length) % this.slides.length;
  }

  get nextIndex(): number {
    return (this.activeIndex + 1) % this.slides.length;
  }

  readonly slides: PromoSlide[] = [
    {
      id: 'shields2europe-report',
      eyebrow: 'Threat Intelligence 2026',
      logo: 'img/shields2europe/shields2europe-white.png',
      logoAlt: 'Shields2Europe',
      title: 'Our team stops attacks before they reach your business',
      bullets: [
        '60,593 high-severity attacks mitigated in 2026',
        'Surges up to 2.5 Tbps defended across Europe',
        'DDoS, Origin Protection, WAF & Anycast DNS with 24/7 SOC',
      ],
      ctaLabel: 'Explore Threat Report 2026',
      route: '/security/report',
      image: '/img/servicos/seguranca.jpeg',
      imageAlt: 'Shields2Europe Cyber Defense',
    },
    {
      id: 'ip-transit',
      eyebrow: 'Connectivity',
      title: 'London–Lisbon Premium IP Transit',
      bullets: [
        '95th Percentile Billing',
        'Lower financial risk with a 15–30 day pilot port',
        'Billing aligned with your actual traffic usage',
        'Scale on demand without renegotiating contracts',
        'Optimised connectivity to Africa and Brazil',
      ],
      ctaLabel: 'Get started',
      route: '/service-contact',
      image: '/img/ip_transit_campaign_tceu.png',
      imageAlt: 'London–Lisbon Premium IP Transit',
    },
    {
      id: 'cloud',
      eyebrow: 'Sovereign Cloud',
      title: 'A Cloud Built For High Performance',
      bullets: [
        'Virtual Infrastructure (IaaS)',
        'Storage-as-a-Service',
        'Backup2Europe',
        'Kubernetes',
        'VMware Alternative',
      ],
      ctaLabel: 'Start now',
      href: 'https://clouds2europe.com/',
      image: '/img/cloud2africamap2025.png',
      imageAlt: 'Clouds2Europe high-performance cloud network',
    },
    {
      id: 'cloud-on-ramp',
      eyebrow: 'Multi-Cloud',
      title: 'Cloud On-Ramp Without Borders',
      description:
        '380+ cloud-to-cloud global workloads — turbocharged. Spin up a virtual router to handle traffic between two or more clouds with ultra-low latency.',
      ctaLabel: 'Talk to an Expert',
      route: '/contact',
      image: '/img/redewioccmapa2025.png',
      imageAlt: 'Global cloud on-ramp map',
    },
    {
      id: 'naas',
      eyebrow: 'Network-as-a-Service',
      title: 'Network-as-a-Service',
      bullets: [
        'Data Center to Cloud',
        'Data Center Interconnect',
        'Cloud-to-Cloud & Virtual PoP',
        'Global WAN & Internet Exchange',
      ],
      ctaLabel: 'Talk to an Expert',
      route: '/contact',
      image: '/img/telcable-naas.png',
      imageAlt: 'TelCables Network-as-a-Service',
    },
    {
      id: 'partners',
      eyebrow: 'Global Ecosystem',
      title: 'Join Our Global Partners Program',
      description: 'Unlock new business opportunities to drive success and deliver value.',
      bullets: [
        'Finders',
        'Sales Agents',
        'Resellers',
      ],
      ctaLabel: 'Join now',
      href: 'https://partners.angolacables.co.ao/',
      image: '/img/partnerprogram.png',
      imageAlt: 'TelCables Global Partners Program',
    },
  ];

  ngOnInit(): void {
    this.startAutoplay();
  }

  ngOnDestroy(): void {
    this.stopAutoplay();
  }

  prevSlide(event?: Event): void {
    event?.preventDefault();
    this.goToSlide(this.prevIndex);
  }

  nextSlide(event?: Event): void {
    event?.preventDefault();
    this.goToSlide(this.nextIndex);
  }

  goToSlide(index: number, event?: Event): void {
    event?.preventDefault();
    const len = this.slides.length;
    this.activeIndex = ((index % len) + len) % len;
    this.resetAutoplay();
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
      this.goToSlide(this.nextIndex);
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
}
