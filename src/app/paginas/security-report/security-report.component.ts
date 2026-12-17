import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MenuComponent } from '../../layout/menu/menu.component';
import { RodapeComponent } from '../../layout/rodape/rodape.component';

@Component({
  selector: 'app-security-report',
  imports: [CommonModule, MenuComponent, RodapeComponent],
  templateUrl: './security-report.component.html',
  styleUrl: './security-report.component.css'
})
export class SecurityReportComponent implements OnInit {
  readonly reportPt = '/docs/shields2europe-threat-report-2026-pt.pdf';
  readonly reportEn = '/docs/shields2europe-threat-report-2026-en.pdf';

  readonly stats = [
    { value: '9.1M', label: 'DDoS attacks worldwide in H1 2026', source: 'NETSCOUT' },
    { value: '+1,286%', label: 'YoY surge in attacks above 1 Tbps', source: 'NETSCOUT' },
    { value: '60,593', label: 'High-severity attacks mitigated in 2026', source: 'TelCables Europe' },
  ];

  readonly insideReport = [
    {
      chapter: '01',
      title: '2026 Backbone Mitigation Telemetry',
      teaser: 'Full bandwidth & packet peaks, daily attack cadence, and cloud-scrubbing diversion benchmarks.',
    },
    {
      chapter: '02',
      title: 'Portugal & European Exposure',
      teaser: 'Why regional fixed-network operators face disproportionate risk — and where vulnerabilities concentrate.',
    },
    {
      chapter: '03',
      title: '2027 Threat Forecasts & AI Risks',
      teaser: 'How short-burst floods, residential proxies, and autonomous botnets are reshaping network defense.',
    },
    {
      chapter: '04',
      title: 'NIS2 & Executive Action Plan',
      teaser: 'Concrete hardening checklists and recovery priorities tailored for CEOs, CTOs, CISOs, and NOC teams.',
    },
  ];

  ngOnInit(): void {
    this.track('threat_report_page_view', { page: '/security/report' });
  }

  trackDownload(lang: 'pt' | 'en', source: string): void {
    this.track('threat_report_download', { lang, source, page: '/security/report' });
  }

  private track(event: string, params: Record<string, any>): void {
    const w = window as any;
    if (typeof w.gtag === 'function') { w.gtag('event', event, params); }
  }
}
