import { Component, inject } from '@angular/core';
import { AsyncPipe, CommonModule } from '@angular/common';
import { TranslateService } from '@ngx-translate/core';
import { EventoService } from '../../services/evento.service';

@Component({
  selector: 'app-eventos-listar',
  imports: [
    AsyncPipe,
    CommonModule,
  ],
  templateUrl: './eventos-listar.component.html',
  styleUrl: './eventos-listar.component.css'
})
export class EventosListarComponent {
  private eventoService = inject(EventoService);
  eventos$ = this.eventoService.getEventos();

  constructor(private translate: TranslateService) {}

  useLanguage(language: string): void {
    this.translate.use(language);
  }

  getPlainExcerpt(html?: string): string {
    if (!html) return '';
    return html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  }

  async onDelete(id: string) {
    if (confirm('Tem certeza que deseja excluir este evento?')) {
      try {
        await this.eventoService.deleteEvento(id);
        console.log('✅ Evento deletado com sucesso');
      } catch (err) {
        console.error('❌ Erro ao deletar evento:', err);
      }
    }
  }
}
