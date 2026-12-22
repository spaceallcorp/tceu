import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MenuComponent } from '../../layout/menu/menu.component';
import { RodapeComponent } from '../../layout/rodape/rodape.component';
import { ThreatReportPopupComponent } from '../../layout/threat-report-popup/threat-report-popup.component';

@Component({
  selector: 'app-security-report',
  imports: [CommonModule, RouterLink, MenuComponent, RodapeComponent, ThreatReportPopupComponent],
  templateUrl: './security-report.component.html',
  styleUrl: './security-report.component.css'
})
export class SecurityReportComponent implements OnInit {
  @ViewChild(ThreatReportPopupComponent)
  private threatReportPopup?: ThreatReportPopupComponent;

  readonly stats = [
    { value: '9.1M', label: 'DDoS attacks worldwide in H1 2026', source: 'NETSCOUT' },
    { value: '+1,286%', label: 'YoY surge in attacks above 1 Tbps', source: 'NETSCOUT' },
    { value: '60,593', label: 'High-severity attacks mitigated in 2026', source: 'TelCables Europe' },
    { value: '2.5 Tbps', label: 'Peak volumetric surges analyzed in 2026', source: 'TelCables Europe' },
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

  openThreatReportPopup(source: string, lang: 'pt' | 'en' = 'pt'): void {
    this.threatReportPopup?.open(source, lang);
  }

  private track(event: string, params: Record<string, any>): void {
    const w = window as any;
    if (typeof w.gtag === 'function') { w.gtag('event', event, params); }
  }
}
