import { Component, inject } from '@angular/core';
import { AsyncPipe, DatePipe, SlicePipe } from '@angular/common';
import { TranslateService } from '@ngx-translate/core';
import { map } from 'rxjs/operators';
import { NoticiaService } from '../../services/noticia.service';

@Component({
  selector: 'app-noticias-listar',
  imports: [
    AsyncPipe,
    DatePipe,
    SlicePipe
  ],
  templateUrl: './noticias-listar.component.html',
  styleUrl: './noticias-listar.component.css'
})
export class NoticiasListarComponent {
  private noticiaService = inject(NoticiaService);

  noticias$ = this.noticiaService.getNoticias().pipe(
    map(noticias =>
      [...noticias].sort((a, b) => {
        const timeB = this.toDate(b.createdAt)?.getTime() ?? 0;
        const timeA = this.toDate(a.createdAt)?.getTime() ?? 0;
        return timeB - timeA;
      })
    )
  );

  constructor(private translate: TranslateService) {}

  useLanguage(language: string): void {
    this.translate.use(language);
  }

  toDate(value: any): Date | null {
    if (!value) return null;
    if (typeof value?.toDate === 'function') {
      return value.toDate();
    }
    if (value instanceof Date) {
      return isNaN(value.getTime()) ? null : value;
    }
    const parsed = new Date(value);
    return isNaN(parsed.getTime()) ? null : parsed;
  }

  getPlainText(html?: string): string {
    if (!html) return '';
    return html
      .replace(/<[^>]*>/g, ' ')
      .replace(/&nbsp;/gi, ' ')
      .replace(/&amp;/gi, '&')
      .replace(/&quot;/gi, '"')
      .replace(/&#39;|&apos;/gi, "'")
      .replace(/&lt;/gi, '<')
      .replace(/&gt;/gi, '>')
      .replace(/&rsquo;|&lsquo;/gi, "'")
      .replace(/&ldquo;|&rdquo;/gi, '"')
      .replace(/&ndash;/gi, '–')
      .replace(/&mdash;/gi, '—')
      .replace(/\s+/g, ' ')
      .trim();
  }
}
