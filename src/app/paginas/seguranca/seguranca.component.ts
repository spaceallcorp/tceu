import {
  AfterViewInit,
  Component,
  OnDestroy,
  ViewChild,
  inject,
} from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';
import { MenuComponent } from '../../layout/menu/menu.component';
import { RodapeComponent } from '../../layout/rodape/rodape.component';
import { Ad2Component } from '../../layout/ad2/ad2.component';
import { ThreatReportPopupComponent } from '../../layout/threat-report-popup/threat-report-popup.component';

export interface SecurityProduct {
  id: string;
  name: string;
  layer: string;
  route: string;
  tagline: string;
  description: string;
  features: string[];
  idealFor: string[];
  highlight: string;
  icon: 'clean-pipe' | 'origin' | 'application' | 'dns';
}

export interface SecurityStat {
  value: string;
  label: string;
}

@Component({
  selector: 'app-seguranca',
  imports: [
    MenuComponent,
    RodapeComponent,
    Ad2Component,
    RouterLink,
    ThreatReportPopupComponent,
  ],
  templateUrl: './seguranca.component.html',
  styleUrls: ['./seguranca.component.css'],
})
export class SegurancaComponent implements AfterViewInit, OnDestroy {
  @ViewChild(ThreatReportPopupComponent)
  private threatReportPopup?: ThreatReportPopupComponent;

  private translate = inject(TranslateService);
  private route = inject(ActivatedRoute);
  private fragmentSub?: Subscription;

  readonly stats: SecurityStat[] = [
    { value: '60,593', label: 'High-Severity Attacks Mitigated in 2026' },
    { value: 'Up to 2.5 Tbps', label: 'Peak Volumetric Surges Defended' },
    { value: '24/7/365', label: 'Proactive SOC & Cloud Scrubbing' },
    { value: '4 Layers', label: 'DDoS, Origin, WAF & Anycast DNS' },
  ];

  readonly threatVectors: string[] = [
    'Multi-Tbps Volumetric DDoS',
    'UDP & SYN Floods',
    'Carpet Bombing / Bit-and-Piece (all CIDR blocks)',
    'Application, API & Bot Attacks',
    'DNS Attacks',
  ];

  readonly specialists: { name: string; role: string; photo: string | null; initials: string }[] = [
    {
      name: 'Ariete Pereira',
      role: 'Partner Manager & Global Sales',
      photo: 'img/equipa/ariete-telcables.png',
      initials: 'AP',
    },
    {
      name: 'Jorge Vieira',
      role: 'Sales Manager',
      photo: 'img/equipa/jorge-telcables.jpg',
      initials: 'JV',
    },
  ];

  readonly securityProducts: SecurityProduct[] = [
    {
      id: 'clean-pipe',
      name: 'Clean Pipe - Anti-DDoS',
      layer: 'Layer 3 / 4 · Network Perimeter',
      route: '/product/cleanpipe_-_anti-ddos',
      tagline: 'Volumetric DDoS mitigation before malicious traffic reaches your edge.',
      description:
        'Scrubs high-volume and protocol-level DDoS attacks inline across our carrier backbone so only clean, legitimate traffic reaches your IP prefixes and ASN.',
      features: [
        'Inline scrubbing centers with zero latency overhead',
        'Always-on or on-demand BGP traffic diversion',
        'High-capacity volumetric and protocol flood defense',
        'Real-time traffic telemetry and attack reporting',
      ],
      idealFor: ['ISPs', 'Finance', 'Enterprises', 'Public Sector'],
      highlight: 'Stops volumetric floods at the backbone before they saturate your links.',
      icon: 'clean-pipe',
    },
    {
      id: 'origin-protection',
      name: 'Origin Protection',
      layer: 'Layer 3 / 4 · Origin & Tunnel Shield',
      route: '/product/origin_protection_-_anti-ddos',
      tagline: 'Encrypted GRE/IPsec tunnels and IP masking for core servers and cloud origins.',
      description:
        'Keeps your core data center servers and cloud infrastructure hidden behind protected edge IPs, delivering scrubbed traffic over encrypted tunnels.',
      features: [
        'Origin IP masking with zero direct public exposure',
        'Encrypted GRE/IPsec clean-traffic tunnel delivery',
        'Always-on carrier-grade targeted attack absorption',
        'Seamless protection for hybrid and multi-cloud origins',
      ],
      idealFor: ['Cloud Origins', 'Data Centers', 'E-Commerce', 'Gaming & Media'],
      highlight: 'Keep real origin IPs unreachable while preserving low-latency delivery.',
      icon: 'origin',
    },
    {
      id: 'application-protection',
      name: 'Application Protection',
      layer: 'Layer 7 · WAF & API Security',
      route: '/product/application_protection_service',
      tagline: 'Next-generation WAF, API defense, and bot mitigation for web workloads.',
      description:
        'Inspects HTTP/HTTPS traffic in real time to block OWASP Top 10 exploits, credential stuffing, abusive bots, and application-layer DDoS without slowing users.',
      features: [
        'Next-gen Web Application Firewall (OWASP Top 10)',
        'Automated bot mitigation and abuse prevention',
        'API endpoint security and intelligent rate-limiting',
        'Custom security rulesets with real-time threat analytics',
      ],
      idealFor: ['Web Platforms', 'SaaS & APIs', 'FinTech', 'Online Retail'],
      highlight: 'Defend critical web apps and APIs against sophisticated L7 exploits.',
      icon: 'application',
    },
    {
      id: 'dns-protection',
      name: 'DNS Protection',
      layer: 'DNS Layer · Anycast & DNSSEC',
      route: '/product/dns_protection_service',
      tagline: 'Resilient global Anycast DNS with DNSSEC and DNS flood mitigation.',
      description:
        'Protects your domain resolution layer against DNS amplification and query floods, ensuring fast, authenticated lookups and continuous service availability.',
      features: [
        'Globally distributed Anycast authoritative DNS',
        'Integrated DNSSEC cryptographic response validation',
        'High-volume DNS flood and amplification mitigation',
        'Ultra-low latency global domain resolution',
      ],
      idealFor: ['Critical Domains', 'Telecoms', 'Multi-Region', 'CDNs'],
      highlight: 'Keep every domain reachable worldwide, even during massive DNS floods.',
      icon: 'dns',
    },
  ];

  constructor() {
    this.translate.setDefaultLang('pt');
    this.translate.use(this.translate.currentLang || 'pt');
  }

  ngAfterViewInit(): void {
    this.fragmentSub = this.route.fragment.subscribe((fragment) => {
      if (fragment) {
        this.scrollToFragment(fragment);
      }
    });
  }

  ngOnDestroy(): void {
    this.fragmentSub?.unsubscribe();
  }

  openThreatReportPopup(source: string, lang: 'pt' | 'en' = 'pt'): void {
    this.threatReportPopup?.open(source, lang);
  }

  trackThreatReportCta(source: string): void {
    this.trackAnalyticsEvent('threat_report_cta_click', { source, page: '/security' });
  }

  trackDownload(lang: 'pt' | 'en', source: string): void {
    this.trackAnalyticsEvent('threat_report_download', { lang, source, page: '/security' });
  }

  private trackAnalyticsEvent(eventName: string, params: Record<string, any>): void {
    const w = window as any;
    if (typeof w.gtag === 'function') {
      w.gtag('event', eventName, params);
    }
  }

  private scrollToFragment(fragment: string): void {
    setTimeout(() => {
      const target = document.getElementById(fragment);
      if (target) {
        const headerOffset = 110;
        const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }, 60);
  }

  useLanguage(language: string): void {
    this.translate.use(language);
  }
}
