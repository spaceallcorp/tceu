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

export interface DataCenterProduct {
  id: string;
  name: string;
  category: string;
  route: string;
  tagline: string;
  description: string;
  features: string[];
  idealFor: string[];
  highlight: string;
  icon: 'colocation' | 'managed' | 'cross-connect';
}

export interface DataCenterStat {
  value: string;
  label: string;
}

@Component({
  selector: 'app-datacentersevices',
  imports: [
    MenuComponent,
    RodapeComponent,
    Ad2Component,
    RouterLink,
  ],
  templateUrl: './datacentersevices.component.html',
  styleUrls: ['./datacentersevices.component.css'],
})
export class DatacentersevicesComponent implements AfterViewInit, OnDestroy {
  private translate = inject(TranslateService);
  private route = inject(ActivatedRoute);
  private fragmentSub?: Subscription;

  readonly stats: DataCenterStat[] = [
    { value: 'Tier III', label: 'Resilient Carrier-Neutral Facilities' },
    { value: 'N+1', label: 'Redundant Power & Precision Cooling' },
    { value: '24/7/365', label: 'Biometric Security & NOC Support' },
    { value: 'Direct', label: 'Subsea, IXP & Cloud Interconnects' },
  ];

  readonly dataCenterProducts: DataCenterProduct[] = [
    {
      id: 'colocation',
      name: 'Co-Location',
      category: 'Tier III · Rack & Cage Hosting',
      route: '/product/colocation',
      tagline: 'Carrier-neutral hosting across Lisbon, London, and Marseille.',
      description:
        'Host your mission-critical racks in secure, high-availability European facilities engineered with redundant power, precision cooling, and direct global backbone access.',
      features: [
        'Biometric physical access and multi-layer security',
        'N+1 redundant power feeds and precision HVAC cooling',
        'Direct reach to IXPs, OTTs, carriers, and subsea cables',
        'High uptime backed by 24/7/365 NOC monitoring',
      ],
      idealFor: ['Technology', 'Finance', 'Energy', 'Manufacturing', 'Public Sector'],
      highlight: 'Deploy critical hardware in carrier-neutral hubs built for continuous uptime.',
      icon: 'colocation',
    },
    {
      id: 'managed-services',
      name: 'Managed Services',
      category: 'Operations · 24/7 Engineering & Remote Hands',
      route: '/product/managed_services',
      tagline: 'End-to-end infrastructure operations, remote hands, and expert engineering.',
      description:
        'Extend your IT team with certified on-site technicians and network architects handling deployment, migrations, maintenance, monitoring, and rapid interventions.',
      features: [
        '24/7/365 on-site Remote Hands, racking, and cable management',
        'Infrastructure design, migration, and integration consulting',
        'Hardware swaps, diagnostics, and emergency interventions',
        'Ongoing performance optimization and operational audits',
      ],
      idealFor: ['Enterprises', 'Telecom', 'Finance', 'Technology', 'Public Sector'],
      highlight: 'Certified engineers on site around the clock — no travel or local staff required.',
      icon: 'managed',
    },
    {
      id: 'cross-connect',
      name: 'Cross Connect',
      category: 'Interconnection · Dedicated Physical Links',
      route: '/product/colocation',
      tagline: 'Private, ultra-low latency links inside the data center.',
      description:
        'Establish dedicated physical fiber, copper, or coaxial connections directly between your colocated racks and carriers, cloud on-ramps, IXPs, or business partners.',
      features: [
        'Dedicated physical fiber, copper, and coaxial patching',
        'Direct access to global carriers, ISPs, and hyperscalers',
        'Deterministic ultra-low latency and enhanced data privacy',
        'Fast provisioning with scalable bandwidth options',
      ],
      idealFor: ['ISPs', 'Carriers', 'Cloud Providers', 'Enterprises', 'Media'],
      highlight: 'Connect directly to clouds and networks inside the facility with zero public hops.',
      icon: 'cross-connect',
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
