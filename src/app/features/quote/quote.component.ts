import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonList, IonItem, IonLabel, IonInput, IonSelect, IonSelectOption, IonTextarea, IonDatetime, IonButton, IonIcon, ToastController } from '@ionic/angular/standalone';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { LeadService } from '../../core/services/lead.service';
import { addIcons } from 'ionicons';
import { arrowBackOutline, sendOutline } from 'ionicons/icons';

@Component({
  selector: 'app-quote',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, IonContent, IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonList, IonItem, IonLabel, IonInput, IonSelect, IonSelectOption, IonTextarea, IonDatetime, IonButton, IonIcon],
  templateUrl: './quote.component.html',
  styleUrls: ['./quote.component.css']
})
export class QuoteComponent {
  fb = inject(FormBuilder);
  leadService = inject(LeadService);
  toastCtrl = inject(ToastController);
  router = inject(Router);
  route = inject(ActivatedRoute);

  quoteForm: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    type: ['', Validators.required],
    budget: ['', Validators.required],
    date: ['', Validators.required],
    message: ['', [Validators.required, Validators.minLength(10)]]
  });

  constructor() {
    addIcons({ arrowBackOutline, sendOutline });
    
    this.route.queryParams.subscribe(params => {
      if (params['service']) {
        this.quoteForm.patchValue({ type: params['service'] });
      }
    });
  }

  async submit() {
    if (this.quoteForm.valid) {
      await this.leadService.saveLead(this.quoteForm.value);
      
      const toast = await this.toastCtrl.create({
        message: '¡Solicitud enviada! Nos pondremos en contacto pronto.',
        duration: 3000,
        color: 'success',
        position: 'bottom'
      });
      await toast.present();
      
      this.quoteForm.reset();
      setTimeout(() => this.router.navigate(['/home']), 1000);
    }
  }
}
