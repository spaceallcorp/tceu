import { Component, AfterViewInit, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslateService, TranslatePipe } from '@ngx-translate/core';
import { Subscription, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { ParceirosComponent } from '../parceiros/parceiros.component';
import { EventosListarComponent } from '../eventos-listar/eventos-listar.component';
import { Ad2Component } from '../ad2/ad2.component';
import { SlideshowComponent } from '../slideshow/slideshow.component';
import { NoticiasListarComponent } from '../noticias-listar/noticias-listar.component';
import { CertificacoesComponent } from '../certificacoes/certificacoes.component';
import { NgMagnizoomModule } from 'ng-magnizoom';
import { ProductService } from '../../services/product.service';
import { Produto } from '../../models/products.models';

declare const UIkit: any; // Access UIkit globally

export interface HighlightedConnectivityProduct {
  id: string;
  name: string;
  description: string;
  category: string;
  image: string;
  icon: string;
  route: string[];
  metrics: { title: string; value: string }[];
  features: string[];
  subServices?: { label: string; route: string[] }[];
  ctaLabel: string;
}

@Component({
  selector: 'app-angolacables',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    CertificacoesComponent,
    SlideshowComponent,
    NgMagnizoomModule,
    Ad2Component,
    EventosListarComponent,
    ParceirosComponent,
    TranslatePipe,
    RouterLink,
    NoticiasListarComponent
  ],
  templateUrl: './angolacables.component.html',
  styleUrl: './angolacables.component.css',
})
export class AngolacablesComponent implements OnInit, AfterViewInit, OnDestroy {
  selectedImage: string | null = null;
  selectedImageDesc: string | null = null;

  highlightedProducts: HighlightedConnectivityProduct[] = [];
  isLoadingHighlights = true;

  private productsSub?: Subscription;

  constructor(
    private translate: TranslateService,
    private productService: ProductService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadHighlightedConnectivityProducts();
  }

  private loadHighlightedConnectivityProducts(): void {
    this.isLoadingHighlights = true;

    const specs: {
      key: string;
      icon: string;
      fallbackImage: string;
      fallbackDescription?: string;
      fallbackMetrics?: { title: string; value: string }[];
      fallbackFeatures?: string[];
      match: (id: string, name: string) => boolean;
    }[] = [
      {
        key: 'ip-transit',
        icon: 'world',
        fallbackImage: 'img/ip-transit.jpg',
        fallbackDescription:
          'Carrier-grade BGP IP Transit enabling global IP reachability, dedicated ASN advertising, and scalable capacity across our subsea and terrestrial backbone.',
        fallbackMetrics: [
          { value: '2+ Tbps', title: 'IP Network Capacity' },
          { value: '99.95%', title: 'Global SLA Uptime' },
        ],
        fallbackFeatures: [
          'Full IPv4 & IPv6 BGP routing over AS37468',
          '23rd most interconnected network globally (CAIDA)',
          'Low-latency subsea routes with 24/7 European NOC',
        ],
        match: (id, name) =>
          id === 'ip_transit' ||
          id === 'ip_transit_service' ||
          name.includes('ip transit'),
      },
      {
        key: 'remote-peering',
        icon: 'link',
        fallbackImage: 'img/remote-peering-telcables.png',
        match: (id, name) =>
          id === 'remote_peering' ||
          id === 'remote_peering_service' ||
          name.includes('remote peering'),
      },
      {
        key: 'iplc',
        icon: 'bolt',
        fallbackImage: 'img/ip-network-telcables.jpg',
        match: (id, name) =>
          id === 'iplc' ||
          id.includes('iplc') ||
          name.includes('iplc') ||
          name.includes('international private leased'),
      },
    ];

    this.productsSub = this.productService
      .getProducts()
      .pipe(
        catchError((err) => {
          console.error('[AngolacablesComponent] Error loading connectivity products:', err);
          return of([] as Produto[]);
        })
      )
      .subscribe((products) => {
        const matched: HighlightedConnectivityProduct[] = [];

        for (const spec of specs) {
          const found = products.find((p) => {
            const id = String(p.id ?? '').toLowerCase().trim();
            const name = String(p.name ?? '').toLowerCase().trim();
            return spec.match(id, name);
          });

          if (found) {
            const apiMetrics = Array.isArray(found.metrics)
              ? found.metrics.filter((m) => m && (m.value || m.title))
              : [];
            const mergedMetrics = [...apiMetrics];
            if (spec.fallbackMetrics) {
              for (const fm of spec.fallbackMetrics) {
                if (mergedMetrics.length >= 2) break;
                if (!mergedMetrics.some((m) => m.title?.toLowerCase() === fm.title.toLowerCase())) {
                  mergedMetrics.push(fm);
                }
              }
            }

            const apiFeatures = Array.isArray(found.features)
              ? found.features.map((f) => String(f ?? '').trim()).filter(Boolean)
              : [];
            const mergedFeatures = [...apiFeatures];
            if (spec.fallbackFeatures) {
              for (const ff of spec.fallbackFeatures) {
                if (mergedFeatures.length >= 3) break;
                if (!mergedFeatures.some((f) => f.toLowerCase() === ff.toLowerCase())) {
                  mergedFeatures.push(ff);
                }
              }
            }

            matched.push({
              id: String(found.id),
              name: found.name,
              description: found.description || spec.fallbackDescription || '',
              category: found.productCategory || 'Connectivity',
              image: found.coverUrl || found.featuredImageUrl || spec.fallbackImage,
              icon: spec.icon,
              route: ['/product', String(found.id)],
              metrics: mergedMetrics.slice(0, 2),
              features: mergedFeatures.slice(0, 3),
              ctaLabel: 'Explore Service',
            });
          }
        }

        const shieldServiceDefs = [
          { id: 'cleanpipe_-_anti-ddos', label: 'Clean Pipe - Anti-DDoS' },
          { id: 'origin_protection_-_anti-ddos', label: 'Origin Protection' },
          { id: 'application_protection_service', label: 'Application Protection' },
          { id: 'dns_protection_service', label: 'DNS Protection' },
        ];

        const matchedShieldProducts = shieldServiceDefs
          .map((def) =>
            products.find((p) => String(p.id ?? '').toLowerCase().trim() === def.id)
          )
          .filter((p): p is Produto => Boolean(p));

        const shieldCover =
          matchedShieldProducts.find((p) => p.coverUrl)?.coverUrl ||
          matchedShieldProducts.find((p) => p.featuredImageUrl)?.featuredImageUrl ||
          'img/servicos/seguranca.jpeg';

        matched.push({
          id: 'shields2europe',
          name: 'Shields2Europe',
          description:
            'Comprehensive security pack safeguarding your network perimeter, cloud origins, web applications, and DNS infrastructure from DDoS and cyber threats.',
          category: 'Security Pack',
          image: shieldCover,
          icon: 'shield',
          route: ['/security'],
          metrics: [
            { value: '4 Layers', title: 'Security Suite' },
            { value: '24/7', title: 'DDoS Mitigation' },
          ],
          features: [],
          subServices: shieldServiceDefs.map((def) => ({
            label: def.label,
            route: ['/product', def.id],
          })),
          ctaLabel: 'Explore Security Suite',
        });

        this.highlightedProducts = matched;
        this.isLoadingHighlights = false;
        this.cdr.markForCheck();
      });
  }

  onSelectImage(image: string, desc?: string) {
    this.selectedImage = image;
    this.selectedImageDesc = desc || null;
  }

  useLanguage(language: string): void {
    this.translate.use(language);
  }

  ngAfterViewInit(): void {
    const modal = UIkit.modal('#modal-video');
    const video: HTMLVideoElement | null = document.getElementById('promoVideo') as HTMLVideoElement;

    if (modal && video) {
      document.getElementById('modal-video')?.addEventListener('hidden', () => {
        video.pause();
        video.currentTime = 0;
      });
    }
  }

  ngOnDestroy(): void {
    this.productsSub?.unsubscribe();
  }
}