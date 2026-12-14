import {
  AfterViewInit,
  Component,
  OnDestroy,
  inject,
} from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';
import { MenuComponent } from '../../layout/menu/menu.component';
import { RodapeComponent } from '../../layout/rodape/rodape.component';
import { Ad2Component } from '../../layout/ad2/ad2.component';

export interface CloudProduct {
  id: string;
  name: string;
  category: string;
  route: string;
  tagline: string;
  description: string;
  features: string[];
  idealFor: string[];
  highlight: string;
  icon: 'clouds2europe' | 'backup' | 'storage' | 'kubernetes';
}

export interface CloudStat {
  value: string;
  label: string;
}

@Component({
  selector: 'app-cloudservices',
  imports: [
    MenuComponent,
    RodapeComponent,
    Ad2Component,
    RouterLink,
  ],
  templateUrl: './cloudservices.component.html',
  styleUrl: './cloudservices.component.css',
})
export class CloudservicesComponent implements AfterViewInit, OnDestroy {
  private translate = inject(TranslateService);
  private route = inject(ActivatedRoute);
  private fragmentSub?: Subscription;

  readonly stats: CloudStat[] = [
    { value: 'Zero Egress', label: 'No Hidden Data-Transfer Fees' },
    { value: 'GDPR Ready', label: 'Sovereign European Infrastructure' },
    { value: '24/7/365', label: 'Carrier-Grade Cloud Operations' },
    { value: 'Multi-Cloud', label: 'Open APIs & Hybrid Portability' },
  ];

  readonly cloudProducts: CloudProduct[] = [
    {
      id: 'cloud',
      name: 'Clouds2Europe',
      category: 'Sovereign Cloud · Compute, Storage & AI',
      route: '/clouds2europe',
      tagline: 'Flexible, GDPR-compliant European cloud with zero egress charges.',
      description:
        'Run compute, AI, and mission-critical enterprise workloads on sovereign European infrastructure hosted in carrier-neutral data centers with low latency.',
      features: [
        'Fully managed compute instances and AI-ready fabrics',
        'GDPR-compliant sovereign European cloud regions',
        'Zero egress fees across our carrier-grade backbone',
        'Elastic resource scaling and API-based provisioning',
      ],
      idealFor: ['Technology', 'Finance', 'Public Sector', 'Startups'],
      highlight: 'Keep full data sovereignty in Europe without paying recurring egress fees.',
      icon: 'clouds2europe',
    },
    {
      id: 'backup',
      name: 'Backup2Europe (IaaS)',
      category: 'Resilience · Backup & Disaster Recovery',
      route: '/product/backup2europe',
      tagline: 'Automated, immutable enterprise backup and rapid disaster recovery.',
      description:
        'Protect critical VMs, databases, and workloads with encrypted, geo-redundant backups hosted in secure European facilities for guaranteed business continuity.',
      features: [
        'Automated incremental and ransomware-resilient backups',
        'Geo-redundant European data center storage',
        'Fast granular recovery and strict restore SLAs',
        'End-to-end encryption with zero hardware maintenance',
      ],
      idealFor: ['Enterprises', 'Finance', 'Education', 'Healthcare'],
      highlight: 'Recover rapidly from outages or ransomware with immutable European backups.',
      icon: 'backup',
    },
    {
      id: 'storage',
      name: 'Storage as-a-Service',
      category: 'Data Layer · Object, Block & File',
      route: '/product/storage-as-a-service',
      tagline: 'Elastic S3-compatible storage with zero ingress, egress, or IOPS fees.',
      description:
        'Scale object, high-IOPS block, and distributed file storage securely and predictably — without maintaining physical storage arrays or paying surprise transfer charges.',
      features: [
        'Elastic S3-compatible object, block, and file storage',
        'No ingress, egress, or IOPS surcharges',
        'Built-in encryption at rest and high durability',
        'Cost-effective storage tiers for active and archive data',
      ],
      idealFor: ['Technology', 'Finance', 'Public Sector', 'Manufacturing'],
      highlight: 'Access and move your own data freely with predictable European pricing.',
      icon: 'storage',
    },
    {
      id: 'kubernetes',
      name: 'Kubernetes',
      category: 'Cloud-Native · Managed Containers',
      route: '/product/managed_kubernetes',
      tagline: 'Production-ready managed Kubernetes clusters built for multi-cloud scale.',
      description:
        'Deploy, scale, and operate containerized applications effortlessly with automated upgrades, high-availability control planes, and seamless hybrid portability.',
      features: [
        'Automated cluster provisioning and lifecycle upgrades',
        'High-availability control planes with built-in monitoring',
        'Hybrid and multi-cloud workload portability',
        'Auto-scaling and integrated ingress for cloud-native apps',
      ],
      idealFor: ['DevOps', 'SaaS Providers', 'Finance', 'Telecom'],
      highlight: 'Focus on shipping applications while our cloud engineers operate your clusters.',
      icon: 'kubernetes',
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
