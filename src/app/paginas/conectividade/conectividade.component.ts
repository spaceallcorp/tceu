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

export type ConnectivityGroup = 'all' | 'ip-peering' | 'transport-cloud';

export interface ConnectivityProduct {
  id: string;
  name: string;
  category: string;
  group: Exclude<ConnectivityGroup, 'all'>;
  route: string;
  tagline: string;
  description: string;
  features: string[];
  idealFor: string[];
  highlight: string;
  icon: 'dia' | 'ip' | 'metro' | 'gdc' | 'wave' | 'acloud' | 'peering';
}

export interface ConnectivityStat {
  value: string;
  label: string;
}

@Component({
  selector: 'app-conectividade',
  imports: [
    MenuComponent,
    RodapeComponent,
    Ad2Component,
    RouterLink,
  ],
  templateUrl: './conectividade.component.html',
  styleUrls: ['./conectividade.component.css'],
})
export class ConectividadeComponent implements AfterViewInit, OnDestroy {
  private translate = inject(TranslateService);
  private route = inject(ActivatedRoute);
  private fragmentSub?: Subscription;

  activeGroup: ConnectivityGroup = 'all';

  readonly stats: ConnectivityStat[] = [
    { value: '1,000+', label: 'Interconnected Global Data Centers' },
    { value: '500+', label: 'Cloud Zones Across EMEA, Americas & Asia' },
    { value: '30+ IXPs', label: 'Direct Peering & Low-Latency Routes' },
    { value: '24/7/365', label: 'Carrier-Grade NOC & Up to 99.99% SLA' },
  ];

  readonly connectivityProducts: ConnectivityProduct[] = [
    {
      id: 'dia',
      name: 'Dedicated Internet Access',
      category: 'IP Access · Symmetric DIA',
      group: 'ip-peering',
      route: '/product/direct_internet_access_dia',
      tagline: 'Dedicated, symmetric enterprise Internet with guaranteed QoS.',
      description:
        'Uncontended, high-capacity Internet access across our global low-latency backbone with flexible delivery and on-demand bandwidth upgrades.',
      features: [
        '1:1 dedicated symmetric bandwidth with guaranteed QoS',
        'Direct reach to our global low-latency backbone',
        '24/7/365 proactive NOC support (up to 99.95% SLA)',
        'Flexible billing and rapid on-demand upgrades',
      ],
      idealFor: ['Technology', 'Finance', 'Energy', 'Public Sector'],
      highlight: 'Consistent, uncontended enterprise Internet built for mission-critical sites.',
      icon: 'dia',
    },
    {
      id: 'ip',
      name: 'IP Transit',
      category: 'Global BGP · Tier-1 Backbone',
      group: 'ip-peering',
      route: '/product/ip_transit',
      tagline: 'High-capacity global IP reachability and full BGP routing.',
      description:
        'Carrier-grade BGP peering for ISPs, CDNs, and enterprises advertising their own ASN over redundant subsea and European terrestrial routes.',
      features: [
        'Direct access to global Internet backbone and subsea paths',
        'Full or partial BGP routing tables (IPv4 + IPv6)',
        'Scalable high-capacity ports on demand',
        'Low-latency transatlantic and European routes',
      ],
      idealFor: ['ISPs', 'CDNs', 'Content Providers', 'Enterprises', 'Finance'],
      highlight: 'Scale global reachability with direct Tier-1 peering and subsea diversity.',
      icon: 'ip',
    },
    {
      id: 'metro',
      name: 'Metro Ethernet',
      category: 'Layer 2 VPN · Private Fiber',
      group: 'transport-cloud',
      route: '/product/metro_ethernet',
      tagline: 'Private site-to-site and multisite Layer 2 fiber connections.',
      description:
        'Connect offices, campuses, and regional hubs over symmetric, private metropolitan fiber designed for centralized enterprise networks.',
      features: [
        'Private symmetric Layer 2 point-to-point or multisite links',
        'Consistent low-latency throughput and reliability',
        'Secure, isolated architecture off the public Internet',
        '24/7/365 proactive NOC monitoring and support',
      ],
      idealFor: ['Finance', 'Technology', 'Oil & Gas', 'Manufacturing'],
      highlight: 'Unify metropolitan sites with private, deterministic Layer 2 fiber.',
      icon: 'metro',
    },
    {
      id: 'gdc',
      name: 'Global Data Center Interconnection',
      category: 'Interconnect · L2 / L3 Backbone',
      group: 'transport-cloud',
      route: '/product/global_data_center_interconnection_gdi',
      tagline: 'High-performance private links between global data centers.',
      description:
        'Interconnect facilities across major European and international hubs with redundant backbone paths, deterministic latency, and flexible topologies.',
      features: [
        'Private low-latency data center-to-data center connectivity',
        'Interconnections across major global Tier III hubs',
        'High availability over redundant subsea and terrestrial paths',
        'Flexible point-to-point and multi-point bandwidth options',
      ],
      idealFor: ['Cloud Providers', 'Financial Institutions', 'ISPs', 'Multinationals'],
      highlight: 'Link distributed data centers globally with deterministic performance.',
      icon: 'gdc',
    },
    {
      id: 'wave',
      name: 'Wavelength',
      category: 'Optical Transport · OTN / DWDM',
      group: 'transport-cloud',
      route: '/product/wavelenght_otn_dwdm',
      tagline: 'Dedicated international optical circuits across continents.',
      description:
        'Ultra-high capacity OTN/DWDM wavelengths linking global sites through our resilient submarine and terrestrial optical transport network.',
      features: [
        'Dedicated optical capacity with ultra-low deterministic latency',
        'Global reach across 1,000+ interconnected data centers',
        'End-to-end physical isolation and transport security',
        '24/7/365 specialized optical engineering support',
      ],
      idealFor: ['Multinationals', 'Financial Sector', 'Technology', 'Carriers'],
      highlight: 'Dedicated intercontinental optical wavelengths for bandwidth-intensive workloads.',
      icon: 'wave',
    },
    {
      id: 'acloud',
      name: 'AC Cloud',
      category: 'Cloud Connect · Direct On-Ramp',
      group: 'transport-cloud',
      route: '/product/acloud_connect',
      tagline: 'Direct private connectivity to 500+ global cloud zones.',
      description:
        'Bypass the public Internet with dedicated, low-latency private links directly into AWS, Azure, Google Cloud, and sovereign European cloud regions.',
      features: [
        'Private direct links to AWS, Azure, GCP, and Clouds2Europe',
        'Reach across 500+ cloud zones in EMEA, Americas, and Asia',
        'Consistent low latency and reduced cloud egress costs',
        'Optional secure on-premises hybrid network integration',
      ],
      idealFor: ['Finance', 'Technology', 'Education', 'Entertainment'],
      highlight: 'Connect on-premises networks directly to hyperscalers with predictable latency.',
      icon: 'acloud',
    },
    {
      id: 'peering',
      name: 'Remote Peering',
      category: 'IX Connection · Global Peering',
      group: 'ip-peering',
      route: '/product/ip_transit',
      tagline: 'Reach leading global IXPs without local physical presence.',
      description:
        'Exchange traffic directly at top European and international Internet Exchange Points over our backbone using a single port and provider.',
      features: [
        'Direct access to 30+ major global IXPs without local PoPs',
        'Lower IP transit costs through direct traffic exchange',
        'Shorter routing paths and reduced end-user latency',
        'Rapid provisioning via a single carrier-neutral provider',
      ],
      idealFor: ['ISPs', 'Technology', 'Multinationals', 'Financial Sector'],
      highlight: 'Peer at major global IXPs instantly — zero local hardware or colocation needed.',
      icon: 'peering',
    },
  ];

  get filteredProducts(): ConnectivityProduct[] {
    if (this.activeGroup === 'all') {
      return this.connectivityProducts;
    }
    return this.connectivityProducts.filter((p) => p.group === this.activeGroup);
  }

  constructor() {
    this.translate.setDefaultLang('pt');
    this.translate.use(this.translate.currentLang || 'pt');
  }

  ngAfterViewInit(): void {
    this.fragmentSub = this.route.fragment.subscribe((fragment) => {
      if (fragment) {
        this.activeGroup = 'all';
        this.scrollToFragment(fragment);
      }
    });
  }

  ngOnDestroy(): void {
    this.fragmentSub?.unsubscribe();
  }

  setGroup(group: ConnectivityGroup): void {
    this.activeGroup = group;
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
