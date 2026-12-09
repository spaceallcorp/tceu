import { Component, Inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { CookiesComponent } from './layout/cookies/cookies.component';

const SITE_ORIGIN = 'https://telcables.pt';

/** Page-specific descriptions; anything else falls back to the home description. */
const ROUTE_DESCRIPTIONS: Record<string, string> = {
  '/': 'TelCables Europe, by Angola Cables: neutral, connected and global. Submarine, metro and cloud connectivity, data centre and security solutions, from Lisbon to the world.',
  '/inicio': 'TelCables Europe, by Angola Cables: neutral, connected and global. Submarine, metro and cloud connectivity, data centre and security solutions, from Lisbon to the world.',
  '/clouds2europe': 'Clouds2Europe: AI-ready, egress-zero carrier-grade storage, compute and network. Sovereign-by-design European infrastructure on an 88,000 km backbone with 30+ PoPs across three continents.',
  '/cloud': 'Cloud services by TelCables Europe: Clouds2Europe, Backup2Europe, Storage as-a-Service, Kubernetes and VMware alternatives.',
  '/connectivity': 'Connectivity by TelCables Europe: IP Transit, wavelength, remote peering and cloud connectivity over the Angola Cables network.',
  '/company': 'TelCables Europe, by Angola Cables: a multinational telecommunications company operating a global backbone network from Lisbon.',
  '/contact': 'Contact TelCables Europe for connectivity, cloud, data centre and security solutions.',
};

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TranslateModule, CookiesComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  standalone: true,
})
export class AppComponent {
  title = 'TelCables Europe';

  constructor(
    private translate: TranslateService,
    private router: Router,
    @Inject(DOCUMENT) private document: Document
  ) {
    this.translate.addLangs(['en', 'pt']);
    this.translate.setDefaultLang('en');
    this.translate.use('en');

    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => this.updateCanonical());
  }

  /**
   * Keeps the canonical URL and og:url in sync with the current route, so that
   * every page is indexed under a single URL.
   */
  private updateCanonical(): void {
    const path = this.router.url.split('?')[0].split('#')[0];
    if (path.startsWith('/privacy-policy') || path.startsWith('/privacy-policies')) {
      // Aliases of the privacy page: canonicalise to the main URL.
      this.setMeta('link', 'canonical', null, `${SITE_ORIGIN}/privacypolicy`);
      this.setMeta('meta', 'og:url', 'property', `${SITE_ORIGIN}/privacypolicy`);
      return;
    }
    const url = `${SITE_ORIGIN}${path === '/' ? '/' : path}`;
    this.setMeta('link', 'canonical', null, url);
    this.setMeta('meta', 'og:url', 'property', url);
    this.setMeta('meta', 'og:title', 'property', this.document.title);
    this.setMeta('meta', 'twitter:title', 'name', this.document.title);
    const description = ROUTE_DESCRIPTIONS[path];
    if (description) {
      this.setMeta('meta', 'description', 'name', description);
      this.setMeta('meta', 'og:description', 'property', description);
      this.setMeta('meta', 'twitter:description', 'name', description);
    }
  }

  private setMeta(tag: 'link' | 'meta', key: string, attribute: string | null, value: string): void {
    let element: HTMLLinkElement | HTMLMetaElement | null;
    if (tag === 'link') {
      element = this.document.querySelector(`link[rel="${key}"]`);
      if (!element) {
        element = this.document.createElement('link');
        element.setAttribute('rel', key);
        this.document.head.appendChild(element);
      }
    } else {
      element = this.document.querySelector(`meta[${attribute}="${key}"]`);
      if (!element) {
        element = this.document.createElement('meta');
        element.setAttribute(attribute as string, key);
        this.document.head.appendChild(element);
      }
    }
    element.setAttribute(tag === 'link' ? 'href' : 'content', value);
  }
}
