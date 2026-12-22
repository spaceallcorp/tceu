import { Component, OnInit, ViewChild } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '@auth0/auth0-angular';
import { MenuComponent } from '../../layout/menu/menu.component';
import { AngolacablesComponent } from '../../layout/angolacables/angolacables.component';
import { RodapeComponent } from '../../layout/rodape/rodape.component';
import { SliderComponent } from '../../layout/slider/slider.component';
import { EventosSListarComponent } from '../../layout/eventos-s-listar/eventos-s-listar.component';
import { ThreatReportPopupComponent } from '../../layout/threat-report-popup/threat-report-popup.component';

@Component({
  selector: 'app-inicio',
  imports: [
    MenuComponent,
    AngolacablesComponent,
    EventosSListarComponent,
    RodapeComponent,
    SliderComponent,
    ThreatReportPopupComponent,
    RouterLink,
  ],
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.css'
})
export class InicioComponent implements OnInit {
  @ViewChild(ThreatReportPopupComponent)
  private threatReportPopup?: ThreatReportPopupComponent;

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

  

  constructor(private auth: AuthService, private router: Router) {

  }

 ngOnInit(): void {

  const videoElement = document.getElementById('promoVideo') as HTMLVideoElement;
    if (videoElement) {
      videoElement.muted = true; // Forçar o vídeo a ser mudo
    }
   
  this.auth.isAuthenticated$.subscribe(isAutheticated => {
    if (isAutheticated) {
      this.router.navigate(['/painel']);
      console.log('Usuário Autenticado');
    } else {
      console.log('Usuário Não Autenticado');
    }
  })
 }

  openThreatReportPopup(source: string, lang: 'pt' | 'en' = 'pt'): void {
    this.threatReportPopup?.open(source, lang);
  }

  login(){
    this.auth.loginWithRedirect();

  }

}
