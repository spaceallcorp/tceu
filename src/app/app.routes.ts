import { Routes } from '@angular/router';
import { InicioComponent } from './paginas/inicio/inicio.component';
import { DatacenterComponent } from './paginas/datacenter/datacenter.component';
import { AcercaComponent } from './paginas/acerca/acerca.component';
import { EventosAcComponent } from './paginas/eventos-ac/eventos-ac.component';
import { BlogComponent } from './paginas/blog/blog.component';
import { ConectividadeComponent } from './paginas/conectividade/conectividade.component';
import { CloudservicesComponent } from './paginas/cloudservices/cloudservices.component';
import { DatacentersevicesComponent } from './paginas/datacentersevices/datacentersevices.component';
import { SegurancaComponent } from './paginas/seguranca/seguranca.component';
import { SecurityReportComponent } from './paginas/security-report/security-report.component';
import { ContactoComponent } from './paginas/contacto/contacto.component';

import { ServiceFormComponent } from './layout/service-form/service-form.component';
import { PrivacypolicyComponent } from './paginas/privacypolicy/privacypolicy.component';
import { TermsandconditionsComponent } from './paginas/termsandconditions/termsandconditions.component';
import { ProductDetailComponent } from './layout/produto-detail/produto-detail.component';
import { productResolver } from './resolvers/product.resolvers';
import { Clouds2europeComponent } from './paginas/clouds2europe/clouds2europe.component';


export const routes: Routes = [
  { path: '', component: InicioComponent, title: 'TelCables Europe' },
  { path: 'inicio', component: InicioComponent, title: 'TelCables Europe' },
  { path: 'company', component: AcercaComponent, title: 'Company | TelCables Europe' },

  { path: 'datacenter', component: DatacenterComponent, title: 'Data Center | TelCables Europe' },
  { path: 'eventos', component: EventosAcComponent, title: 'Events | TelCables Europe' },
  { path: 'solutions', component: BlogComponent, title: 'Solutions | TelCables Europe' },
  { path: 'connectivity', component: ConectividadeComponent, title: 'Connectivity | TelCables Europe' },
  { path: 'cloud', component: CloudservicesComponent, title: 'Cloud Services | TelCables Europe' },
  { path: 'data-center', component: DatacentersevicesComponent, title: 'Data Center | TelCables Europe' },
  { path: 'security', component: SegurancaComponent, title: 'Security | TelCables Europe' },
  { path: 'security/report', component: SecurityReportComponent, title: 'Shields2Europe Threat Report 2026 | TelCables Europe' },
  { path: 'contact', component: ContactoComponent, title: 'Contact | TelCables Europe' },
  { path: 'datacenter', component: DatacentersevicesComponent, title: 'Data Center | TelCables Europe' },


  {
    path: 'clouds2europe',
    component: Clouds2europeComponent,
    title: 'Clouds2Europe | TelCables Europe'
  },

  { path: 'service-contact', component: ServiceFormComponent, title: 'Service Contact | TelCables Europe' },


  {
    path: 'privacypolicy',
    component: PrivacypolicyComponent,
    title: 'Privacy Policy | TelCables Europe'
  },
  {
    path: 'privacy-policy',
    component: PrivacypolicyComponent,
    title: 'Privacy Policy | TelCables Europe'
  },
  {
    path: 'privacy-policies',
    component: PrivacypolicyComponent,
    title: 'Privacy Policy | TelCables Europe'
  },
  {
    path: 'termsandconditions',
    component: TermsandconditionsComponent,
    title: 'Terms and Conditions | TelCables Europe'
  },

  {
    path: 'solution',
    loadComponent: () =>
      import('./paginas/solutions/solutions.component').then(
        (m) => m.SolutionsComponent,
      ),
    title: 'Solutions | TelCables Europe'
  },

  {
    path: 'cookies-policy',
    loadComponent: () =>
      import('./paginas/cookies-policy/cookies-policy.component').then(
        (m) => m.CookiesPolicyComponent,
      ),
    title: 'Cookie Policy | TelCables Europe'
  },
  // Produtos (rota com parâmetro)
  {
    path: 'product/:id',
    component: ProductDetailComponent,

    resolve: {
      productName: productResolver
    },

    title: 'Product | TelCables Europe'



  },

  // Produtos Cloud (rota com parâmetro)
  {
    path: 'iaas/:id',
    component: ProductDetailComponent,

    resolve: {
      productName: productResolver
    },

    title: 'Product | TelCables Europe'



  },

  {
    path: 'news',
    loadComponent: () =>
      import('./paginas/noticias/noticias.component').then(
        (m) => m.NoticiasComponent,
      ),
    title: 'News | TelCables Europe'
  },
  {
    path: 'solution/:id',
    loadComponent: () =>
      import('./layout/artigo/artigo.component').then((m) => m.ArtigoComponent),
    title: 'Solution | TelCables Europe'
  },



  // Unknown URLs go back to the home page instead of rendering an empty shell
  { path: '**', redirectTo: '' },
];