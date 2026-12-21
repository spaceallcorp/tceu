import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, Input, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import emailjs from '@emailjs/browser';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-threat-report-popup',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './threat-report-popup.component.html',
  styleUrl: './threat-report-popup.component.css',
})
export class ThreatReportPopupComponent implements AfterViewInit, OnDestroy {
  private static hasAutoTriggeredInAppSession = false;

  @Input() page = '/';
  @Input() autoLaunch = true;

  private popupTimer: any;
  private countdownInterval: any;
  private loadListener?: () => void;
  private openSource?: string;

  readonly threatReportPtUrl = '/docs/shields2europe-threat-report-2026-pt.pdf';
  readonly threatReportEnUrl = '/docs/shields2europe-threat-report-2026-en.pdf';

  selectedReportLang: 'pt' | 'en' = 'pt';
  showAdLauncher = false;
  adLauncherCountdown = 7;
  showThreatReportPopup = false;
  threatReportSubmitting = false;
  threatReportError: string | null = null;
  threatReportLead = { firstName: '', lastName: '', email: '' };

  private readonly EMAILJS_SERVICE_ID =
    environment.emailjs?.paginasContacto?.serviceId ||
    environment.emailjs?.service?.serviceId ||
    '';
  private readonly EMAILJS_TEMPLATE_ID =
    environment.emailjs?.paginasContacto?.templateId ||
    environment.emailjs?.service?.templateId ||
    '';
  private readonly EMAILJS_PUBLIC_KEY =
    environment.emailjs?.paginasContacto?.publicKey ||
    environment.emailjs?.service?.publicKey ||
    '';

  ngAfterViewInit(): void {
    if (this.autoLaunch) {
      this.scheduleAutoLaunch();
    }
  }

  ngOnDestroy(): void {
    this.clearLauncherTimers();
  }

  private clearLauncherTimers(): void {
    if (this.popupTimer) {
      clearTimeout(this.popupTimer);
      this.popupTimer = undefined;
    }
    if (this.countdownInterval) {
      clearInterval(this.countdownInterval);
      this.countdownInterval = undefined;
    }
    if (this.loadListener) {
      window.removeEventListener('load', this.loadListener);
      this.loadListener = undefined;
    }
  }

  private scheduleAutoLaunch(): void {
    if (ThreatReportPopupComponent.hasAutoTriggeredInAppSession) return;
    ThreatReportPopupComponent.hasAutoTriggeredInAppSession = true;

    const startLauncher = () => {
      this.adLauncherCountdown = 7;
      this.showAdLauncher = true;

      this.countdownInterval = setInterval(() => {
        if (this.adLauncherCountdown > 1) {
          this.adLauncherCountdown--;
        }
      }, 1000);

      this.popupTimer = setTimeout(() => {
        this.clearLauncherTimers();
        this.showAdLauncher = false;
        this.openSource = undefined;
        this.showThreatReportPopup = true;
        this.trackAnalyticsEvent('threat_report_popup_shown', { page: this.page });
      }, 7000);
    };

    if (document.readyState === 'complete') {
      setTimeout(startLauncher, 0);
    } else {
      this.loadListener = startLauncher;
      window.addEventListener('load', startLauncher, { once: true });
    }
  }

  dismissAdLauncher(event: Event): void {
    event.stopPropagation();
    this.clearLauncherTimers();
    this.showAdLauncher = false;
  }

  open(source: string, _lang: 'pt' | 'en' = 'pt'): void {
    this.clearLauncherTimers();
    this.showAdLauncher = false;
    ThreatReportPopupComponent.hasAutoTriggeredInAppSession = true;
    this.openSource = source;
    this.selectedReportLang = 'pt';
    this.showThreatReportPopup = true;
    this.threatReportError = null;
    this.trackAnalyticsEvent('threat_report_popup_open', {
      source,
      page: this.page,
      lang: 'pt',
    });
  }

  close(): void {
    this.showThreatReportPopup = false;
    this.openSource = undefined;
  }

  async submitThreatReportLead(): Promise<void> {
    const firstName = this.threatReportLead.firstName.trim();
    const lastName = this.threatReportLead.lastName.trim();
    const email = this.threatReportLead.email.trim();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
    if (!firstName || !lastName || !emailOk) {
      this.threatReportError =
        'Please enter your first name, last name and a valid work email.';
      return;
    }

    this.threatReportSubmitting = true;
    this.threatReportError = null;

    const defaultSource =
      this.page === '/security/report'
        ? 'security_report_page_popup'
        : this.page === '/security'
          ? 'security_page_popup'
          : 'home_page_popup';
    const source = this.openSource || defaultSource;
    const templateParams = {
      firstName,
      lastName,
      email,
      work_email: email,
      user_name: `${firstName} ${lastName}`.trim(),
      lead_type: 'Shields2Europe Threat Report Download',
      source,
      report_language: this.selectedReportLang.toUpperCase(),
      page: this.page,
      message: `Lead requested download of Shields2Europe Threat Report (${this.selectedReportLang.toUpperCase()}).`,
    };

    try {
      if (this.EMAILJS_SERVICE_ID && this.EMAILJS_TEMPLATE_ID && this.EMAILJS_PUBLIC_KEY) {
        await emailjs.send(
          this.EMAILJS_SERVICE_ID,
          this.EMAILJS_TEMPLATE_ID,
          templateParams,
          this.EMAILJS_PUBLIC_KEY
        );
      } else {
        console.warn('[ThreatReportPopup] EmailJS config missing; lead not sent, download allowed.');
      }

      this.trackAnalyticsEvent('threat_report_lead', {
        source,
        page: this.page,
        lang: this.selectedReportLang,
      });
      this.trackAnalyticsEvent('threat_report_download', {
        source,
        page: this.page,
        lang: this.selectedReportLang,
      });
      this.triggerThreatReportDownload(this.selectedReportLang);
      this.showThreatReportPopup = false;
      this.openSource = undefined;
      this.threatReportLead = { firstName: '', lastName: '', email: '' };
    } catch (err) {
      console.error('[ThreatReportPopup] Threat report lead send failed', err);
      this.threatReportError = 'Could not submit right now. Please try again.';
    } finally {
      this.threatReportSubmitting = false;
    }
  }

  private triggerThreatReportDownload(lang: 'pt' | 'en'): void {
    const a = document.createElement('a');
    a.href = lang === 'en' ? this.threatReportEnUrl : this.threatReportPtUrl;
    a.download =
      lang === 'en'
        ? 'Shields2Europe_Threat_Report_2026_EN.pdf'
        : 'Shields2Europe_Threat_Report_2026_PT.pdf';
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  private trackAnalyticsEvent(eventName: string, params: Record<string, any>): void {
    const w = window as any;
    if (typeof w.gtag === 'function') {
      w.gtag('event', eventName, params);
    }
  }
}
