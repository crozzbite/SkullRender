import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonList, IonItem, IonIcon, IonLabel, IonNote, IonCard, IonCardContent, IonButton, ToastController } from '@ionic/angular/standalone';
import { Clipboard } from '@capacitor/clipboard';
import { addIcons } from 'ionicons';
import { arrowBackOutline, copyOutline, logoWhatsapp, mailOutline, logoLinkedin, logoInstagram } from 'ionicons/icons';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, IonContent, IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonList, IonItem, IonIcon, IonLabel, IonNote, IonCard, IonCardContent, IonButton],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  constructor(private toastCtrl: ToastController) {
    addIcons({ arrowBackOutline, copyOutline, logoWhatsapp, mailOutline, logoLinkedin, logoInstagram });
  }

  async copyEmail() {
    await Clipboard.write({
      string: 'skullrender.tech@gmail.com'
    });
    const toast = await this.toastCtrl.create({
      message: 'Correo copiado al portapapeles',
      duration: 2000,
      color: 'dark',
      position: 'top'
    });
    await toast.present();
  }

  openUrl(url: string) {
    window.open(url, '_blank');
  }
}
