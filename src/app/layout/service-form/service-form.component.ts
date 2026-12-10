import { Component } from '@angular/core';
import { MenuComponent } from '../../layout/menu/menu.component';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RodapeComponent } from '../../layout/rodape/rodape.component';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import emailjs, { type EmailJSResponseStatus } from '@emailjs/browser';
import { environment } from '../../../environments/environment';

declare var UIkit: any;

@Component({
  selector: 'app-service-form',
  imports: [MenuComponent, CommonModule, ReactiveFormsModule, RodapeComponent, TranslatePipe],
  templateUrl: './service-form.component.html',
  styleUrl: './service-form.component.css'
})
export class ServiceFormComponent {
  isSubmitting = false;
  translations: any;

  servicesList = [
    { id: 'conectividade', label: 'Connectivity', icon: 'world' },
    { id: 'acesso_internet', label: 'Internet Access', icon: 'bolt' },
    { id: 'data_center', label: 'Data Center', icon: 'server' },
    { id: 'cloud', label: 'Cloud', icon: 'cloud-upload' },
    { id: 'seguranca', label: 'Security', icon: 'lock' },
    { id: 'virtualizacao', label: 'virtualizacao', icon: 'thumbnails' }
  ];

  countries: string[] = [
    'Afghanistan', 'Albania', 'Andorra', 'Angola', 'Anguilla', 'Antarctica', 'Antigua and Barbuda',
    'Argentina', 'Armenia', 'Aruba', 'Australia', 'Austria', 'Azerbaijan', 'Bahamas', 'Bahrain',
    'Bangladesh', 'Barbados', 'Belgium', 'Belize', 'Benin', 'Bermuda', 'Bhutan', 'Bolivia',
    'Bosnia and Herzegovina', 'Botswana', 'Brazil', 'Brunei', 'Bulgaria', 'Burkina Faso', 'Burundi',
    'Cambodia', 'Cameroon', 'Canada', 'Cape Verde', 'Cayman Islands', 'Central African Republic',
    'Chad', 'Chile', 'China', 'Colombia', 'Comoros', 'Congo', 'Costa Rica', 'Croatia', 'Cuba',
    'Curaçao', 'Cyprus', 'Democratic Republic of the Congo', 'Denmark', 'Djibouti', 'Dominica',
    'Ecuador', 'Egypt', 'El Salvador', 'Equatorial Guinea', 'Eritrea', 'Estonia', 'Ethiopia',
    'Fiji', 'Finland', 'France', 'French Guiana', 'Gabon', 'Gambia', 'Georgia', 'Germany', 'Ghana',
    'Gibraltar', 'Greece', 'Grenada', 'Guadeloupe', 'Guam', 'Guatemala', 'Guernsey', 'Guinea',
    'Guinea-Bissau', 'Guyana', 'Iceland', 'India', 'Indonesia', 'Iran', 'Iraq', 'Ireland', 'Israel',
    'Italy', 'Ivory Coast', 'Jamaica', 'Japan', 'Jersey', 'Jordan', 'Kazakhstan', 'Kenya', 'Kuwait',
    'Kyrgyzstan', 'Laos', 'Latvia', 'Lebanon', 'Lesotho', 'Liberia', 'Libya', 'Liechtenstein',
    'Lithuania', 'Luxembourg', 'Macau', 'Madagascar', 'Malawi', 'Malaysia', 'Maldives', 'Mali',
    'Malta', 'Marshall Islands', 'Martinique', 'Mauritania', 'Mauritius', 'Mayotte', 'Mexico',
    'Micronesia', 'Moldova', 'Monaco', 'Mongolia', 'Montenegro', 'Montserrat', 'Morocco',
    'Mozambique', 'Namibia', 'Nauru', 'Nepal', 'Nicaragua', 'Niger', 'Nigeria', 'Niue',
    'Norfolk Island', 'North Korea', 'North Macedonia', 'Norway', 'Oman', 'Pakistan', 'Palau',
    'Palestine', 'Panama', 'Papua New Guinea', 'Paraguay', 'Peru', 'Philippines', 'Pitcairn Islands',
    'Poland', 'Portugal', 'Qatar', 'Réunion', 'Romania', 'Russia', 'Rwanda', 'Saint Barthélemy',
    'Saint Helena', 'Saint Kitts and Nevis', 'Saint Lucia', 'Saint Martin',
    'Saint Pierre and Miquelon', 'Saint Vincent and the Grenadines', 'Samoa', 'San Marino',
    'São Tomé and Príncipe', 'Saudi Arabia', 'Senegal', 'Serbia', 'Seychelles', 'Sierra Leone',
    'Singapore', 'Sint Maarten', 'Slovakia', 'Slovenia', 'Solomon Islands', 'Somalia',
    'South Africa', 'South Georgia and the South Sandwich Islands', 'South Korea', 'South Sudan',
    'Spain', 'Sri Lanka', 'Sudan', 'Suriname', 'Sweden', 'Switzerland', 'Syria', 'Taiwan',
    'Tajikistan', 'Tanzania', 'Thailand', 'Timor-Leste', 'Togo', 'Tokelau', 'Tonga',
    'Trinidad and Tobago', 'Tunisia', 'Turkey', 'Turkmenistan', 'Turks and Caicos Islands',
    'Tuvalu', 'Uganda', 'Ukraine', 'United Arab Emirates', 'United Kingdom', 'United States',
    'Uruguay', 'Uzbekistan', 'Vanuatu', 'Vatican City', 'Venezuela', 'Vietnam',
    'Wallis and Futuna', 'Western Sahara', 'Yemen', 'Zambia', 'Zimbabwe'
  ];

  serviceContact: FormGroup;
  selectedContactType: 'businessLead' | 'serviceProvider' = 'businessLead';

  constructor(private fb: FormBuilder, private translate: TranslateService) {
    this.serviceContact = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [
        Validators.required,
        Validators.email,
        Validators.pattern(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/)
      ]],
      phone: ['', [Validators.required, Validators.pattern(/^\+?\d[\d\s-]{7,18}$/)]],
      message: ['', [Validators.required, Validators.minLength(10)]],
      contactType: ['businessLead', Validators.required],
      potCliente: [''],
      nomeEmpresa: [''],
      paisForm: [''],
      clienteAngolaCables: [''],
      servicoInteresse: this.fb.array([])
    });

    this.serviceContact.get('contactType')?.valueChanges.subscribe((value: 'businessLead' | 'serviceProvider') => {
      this.selectedContactType = value || 'businessLead';
      this.syncConditionalValidators(this.selectedContactType);
    });
  }

  private syncConditionalValidators(type: 'businessLead' | 'serviceProvider'): void {
    if (type === 'serviceProvider') {
      this.servicoInteresse.setValidators([Validators.required]);
    } else {
      this.servicoInteresse.clearValidators();
    }
    this.servicoInteresse.updateValueAndValidity();
  }

  selectContactType(type: 'businessLead' | 'serviceProvider'): void {
    this.serviceContact.get('contactType')?.setValue(type);
  }

  get servicoInteresse(): FormArray {
    return this.serviceContact.get('servicoInteresse') as FormArray;
  }

  isServiceSelected(label: string): boolean {
    return this.servicoInteresse.controls.some((ctrl) => ctrl.value === label);
  }

  onCheckboxChange(event: any): void {
    const formArray: FormArray = this.servicoInteresse;
    const val = event.target.value;

    if (event.target.checked) {
      if (!this.isServiceSelected(val)) {
        formArray.push(this.fb.control(val));
      }
    } else {
      const index = formArray.controls.findIndex((x) => x.value === val);
      if (index !== -1) {
        formArray.removeAt(index);
      }
    }
    formArray.markAsTouched();
    formArray.updateValueAndValidity();
  }

  hasError(controlName: string): boolean {
    const ctrl = this.serviceContact.get(controlName);
    return !!ctrl && ctrl.invalid && (ctrl.dirty || ctrl.touched);
  }

  isValid(controlName: string): boolean {
    const ctrl = this.serviceContact.get(controlName);
    return !!ctrl && ctrl.valid && (ctrl.dirty || ctrl.touched) && !!ctrl.value;
  }

  submitForm(event: Event): void {
    event.preventDefault();
    this.syncConditionalValidators(this.selectedContactType);
    this.serviceContact.markAllAsTouched();
    this.servicoInteresse.markAsTouched();

    if (this.serviceContact.invalid) {
      UIkit.modal('#validation-modal').show();
      return;
    }

    this.isSubmitting = true;
    UIkit.modal('#loading-modal').show();

    const formData = {
      ...this.serviceContact.value,
      servicoInteresse: (this.serviceContact.value.servicoInteresse || []).join(', ')
    };

    const emailConfig = environment.emailjs?.service;

    emailjs.send(
      emailConfig?.serviceId || '',
      emailConfig?.templateId || '',
      formData,
      { publicKey: emailConfig?.publicKey || '' }
    )
      .then(() => {
        UIkit.modal('#loading-modal').hide();
        UIkit.modal('#success-modal').show();
        const currentType = this.selectedContactType;
        this.serviceContact.reset({ contactType: currentType });
        this.servicoInteresse.clear();
        this.isSubmitting = false;
      })
      .catch((error: EmailJSResponseStatus) => {
        console.error('FAILED...', error?.text || error);
        UIkit.modal('#loading-modal').hide();
        UIkit.modal('#error-modal').show();
        this.isSubmitting = false;
      });
  }

  useLanguage(language: string): void {
    this.translate.use(language);
    this.translations?.use?.(language);
  }
}
