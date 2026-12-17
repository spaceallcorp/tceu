import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '@auth0/auth0-angular';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { ChangeDetectorRef } from '@angular/core';

declare var UIkit: any; // add at the top of your component .ts file

export interface MobileProductItem {
  label: string;
  route: string;
  fragment?: string;
  highlight?: boolean;
}

export interface MobileProductCategory {
  id: string;
  title: string;
  icon: string;
  overviewRoute: string;
  items: MobileProductItem[];
}

export interface MobileNavLink {
  label: string;
  route?: string;
  href?: string;
  external?: boolean;
}

@Component({
  selector: 'app-menu',
  imports: [RouterLink, RouterLinkActive, CommonModule, TranslateModule],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.css'
})
export class MenuComponent implements OnInit, OnDestroy {

  isMobileMenuOpen = false;
  isDesktopProductsOpen = false;
  isProductsExpanded = false;
  expandedCategory: string | null = null;

  readonly mobileProductCategories: MobileProductCategory[] = [
    {
      id: 'connectivity',
      title: 'Connectivity',
      icon: 'world',
      overviewRoute: '/connectivity',
      items: [
        { label: 'Dedicated Internet Access', route: '/product/direct_internet_access_dia' },
        { label: 'IP Transit', route: '/product/ip_transit' },
        { label: 'Metro Ethernet', route: '/product/metro_ethernet' },
        { label: 'Global Data Center Interconnection', route: '/product/global_data_center_interconnection_gdi' },
        { label: 'Wavelength', route: '/product/wavelenght_otn_dwdm' },
        { label: 'AC Cloud', route: '/product/acloud_connect' },
        { label: 'Remote Peering', route: '/product/ip_transit' },
      ],
    },
    {
      id: 'cloud',
      title: 'Cloud',
      icon: 'cloud-upload',
      overviewRoute: '/cloud',
      items: [
        { label: 'Clouds2Europe', route: '/clouds2europe' },
        { label: 'Backup2Europe (IaaS)', route: '/product/backup2europe' },
        { label: 'Storage as-a-Service', route: '/product/storage-as-a-service' },
        { label: 'Kubernetes', route: '/product/managed_kubernetes' },
      ],
    },
    {
      id: 'data-center',
      title: 'Data Center',
      icon: 'server',
      overviewRoute: '/data-center',
      items: [
        { label: 'Co-Location', route: '/product/colocation' },
        { label: 'Managed Services', route: '/product/managed_services' },
        { label: 'Cross Connect', route: '/product/colocation' },
      ],
    },
    {
      id: 'security',
      title: 'Security',
      icon: 'lock',
      overviewRoute: '/security',
      items: [
        { label: 'Clean Pipe - Anti-DDoS', route: '/product/cleanpipe_-_anti-ddos' },
        { label: 'Origin Protection', route: '/product/origin_protection_-_anti-ddos' },
        { label: 'Application Protection', route: '/product/application_protection_service' },
        { label: 'DNS Protection', route: '/product/dns_protection_service' },
        { label: 'Shields2Europe Threat Report', route: '/security/report', highlight: true },
      ],
    },
  ];

  readonly mobileNavLinks: MobileNavLink[] = [
    { label: 'Solutions', route: '/solution' },
    { label: 'Clouds2Europe', route: '/clouds2europe' },
    { label: 'Partner Program', href: 'https://partners.angolacables.co.ao/', external: true },
    { label: 'Company', route: '/company' },
  ];

  private readonly onWindowScroll = () => {
    if (this.isDesktopProductsOpen) {
      this.isDesktopProductsOpen = false;
      this.cdr.markForCheck();
    }
    const openDrops = document.querySelectorAll('.uk-navbar-dropdown.uk-open');
    openDrops.forEach(drop => drop.classList.remove('uk-open'));
  };

  private readonly onDocumentClick = (event: Event) => {
    const target = event.target as HTMLElement;
    if (this.isDesktopProductsOpen && !target.closest('.desktop-products-wrap')) {
      this.isDesktopProductsOpen = false;
      this.cdr.markForCheck();
    }
    if (target.closest('.uk-navbar-dropdown a')) {
      this.closeDropdowns();
    }
  };

  private preloadFlags() {
    ['usa', 'en', 'fr'].forEach(flag => {
      new Image().src = `/img/bandeiras/${flag}.png`;
    });
  }

  toggleDesktopProducts(event?: Event): void {
    event?.stopPropagation();
    this.isDesktopProductsOpen = !this.isDesktopProductsOpen;
  }

  closeDesktopProducts(): void {
    this.isDesktopProductsOpen = false;
  }

  openMobileMenu(): void {
    this.isDesktopProductsOpen = false;
    this.isMobileMenuOpen = true;
    this.syncMobileMenuContext();
    this.setBodyScrollLock(true);
  }

  closeMobileMenu(): void {
    if (!this.isMobileMenuOpen) {
      return;
    }
    this.isMobileMenuOpen = false;
    this.setBodyScrollLock(false);
  }

  toggleMobileMenu(): void {
    if (this.isMobileMenuOpen) {
      this.closeMobileMenu();
    } else {
      this.openMobileMenu();
    }
  }

  toggleProductsSection(): void {
    this.isProductsExpanded = !this.isProductsExpanded;
    if (!this.isProductsExpanded) {
      this.expandedCategory = null;
    }
  }

  toggleCategory(categoryId: string): void {
    this.expandedCategory = this.expandedCategory === categoryId ? null : categoryId;
  }

  trackThreatReportLink(source: 'desktop_menu' | 'mobile_menu'): void {
    const w = window as any;
    if (typeof w.gtag === 'function') {
      w.gtag('event', 'threat_report_link_click', { source, page: this.router.url });
    }
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    this.closeDesktopProducts();
    this.closeMobileMenu();
  }

  @HostListener('window:resize')
  onWindowResize(): void {
    if (this.isMobileMenuOpen && window.innerWidth > 1200) {
      this.closeMobileMenu();
    }
    if (this.isDesktopProductsOpen && window.innerWidth <= 1200) {
      this.closeDesktopProducts();
    }
  }

  private syncMobileMenuContext(): void {
    const currentUrl = this.router.url.split('#')[0].split('?')[0];
    if (currentUrl.startsWith('/connectivity')) {
      this.isProductsExpanded = true;
      this.expandedCategory = 'connectivity';
    } else if (currentUrl.startsWith('/cloud')) {
      this.isProductsExpanded = true;
      this.expandedCategory = 'cloud';
    } else if (currentUrl.startsWith('/data-center')) {
      this.isProductsExpanded = true;
      this.expandedCategory = 'data-center';
    } else if (currentUrl.startsWith('/security') || currentUrl.startsWith('/product/')) {
      this.isProductsExpanded = true;
      this.expandedCategory = 'security';
    } else {
      this.isProductsExpanded = false;
      this.expandedCategory = null;
    }
  }

  private setBodyScrollLock(locked: boolean): void {
    if (typeof document !== 'undefined') {
      document.body.style.overflow = locked ? 'hidden' : '';
    }
  }

closeDropdowns(): void {
  // Close all dropdowns
  const openDrops = document.querySelectorAll('.uk-navbar-dropdown.uk-open');
  openDrops.forEach(drop => drop.classList.remove('uk-open'));

  // Properly hide the dropbar via UIkit
  const dropbar = document.querySelector('.uk-navbar-dropbar');
  if (dropbar) {
    dropbar.classList.remove('uk-open');
(dropbar as HTMLElement).style.height = '0px';  }

  // If you want to fully reset the component:
  const nav = document.querySelector('[uk-navbar]'); 
  if (nav) {
    const navbar = UIkit.navbar(nav);
    navbar.$emit('hide'); // force close
  }
}
  
  constructor(
    public auth: AuthService,
    private router: Router,
    private translate: TranslateService,
    private cdr: ChangeDetectorRef
    
  ) {}

  ngOnInit(): void {
    this.preloadFlags();

    // Close dropdowns on scroll
    window.addEventListener('scroll', this.onWindowScroll, { passive: true });

    // Close dropdowns on click inside
    document.addEventListener('click', this.onDocumentClick);
  
    this.auth.isAuthenticated$.subscribe(isAuthenticated => {
      if (isAuthenticated) {
        this.router.navigate(['/painel']);
        console.log('Usuário Autenticado');
      } else {
        console.log('Usuário Não Autenticado');
      }
    });
  }

  ngOnDestroy(): void {
    this.setBodyScrollLock(false);
    window.removeEventListener('scroll', this.onWindowScroll);
    document.removeEventListener('click', this.onDocumentClick);
  }

  useLanguage(language: string): void {
    this.translate.use(language);
    this.updateLanguageDisplay(language);
  }

  onLanguageChange(event: Event): void {
    const selectedValue = (event.target as HTMLSelectElement).value;
    this.useLanguage(selectedValue);
  }


    selectedFlag: string = 'img/bandeiras/ao.png'; // Default flag for PT
  selectedLanguage: string = 'EN'; // Default language text
  private updateLanguageDisplay(language: string): void {
     if (language === 'en') {
    this.selectedFlag = '/img/bandeiras/usa.png';
    this.selectedLanguage = 'EN';
  } else if (language === 'fr') {
    this.selectedFlag = '/img/bandeiras/fr.png';
    this.selectedLanguage = 'FR';
  }

    this.cdr.detectChanges();
  }
  login(): void {
    this.auth.loginWithRedirect();
  }

  logout(): void {
    this.auth.logout();
  }


scrollToSection(sectionId: string): void {
  // Close any open dropdowns before scrolling
  this.closeDropdowns();

  // Allow time for UIkit animations to finish before scrolling
  setTimeout(() => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // Optional: if you have multiple “panels” (like tabbed content or sections),
    // you can emit a custom event here or call a service to tell another component to switch
    // Example:
    // this.panelService.switchTo(sectionId);
  }, 200);
}



}