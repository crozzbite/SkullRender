import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonList, IonItem, IonThumbnail, IonImg, IonLabel, IonText, IonIcon, IonButtons, IonButton, IonBackButton, IonCard, ModalController } from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { DataService, ServiceItem } from '../../core/services/data.service';
import { addIcons } from 'ionicons';
import { globeOutline, phonePortraitOutline, colorPaletteOutline, hardwareChipOutline, closeOutline, checkmarkCircleOutline, arrowBackOutline } from 'ionicons/icons';

@Component({
  selector: 'app-service-detail-modal',
  standalone: true,
  imports: [CommonModule, IonContent, IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, IonIcon, IonText, IonList, IonItem, IonLabel],
  templateUrl: './service-detail-modal.component.html',
  styleUrls: ['./service-detail-modal.component.css']
})
export class ServiceDetailModalComponent {
  service!: ServiceItem;

  constructor(private modalCtrl: ModalController, private router: Router) {
    addIcons({ closeOutline, checkmarkCircleOutline });
  }

  close() {
    this.modalCtrl.dismiss();
  }

  quoteService() {
    this.modalCtrl.dismiss({ quote: true });
  }
}

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, IonContent, IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton, IonList, IonItem, IonThumbnail, IonImg, IonLabel, IonText, IonIcon, IonCard],
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.css']
})
export class ServicesComponent {
  private dataService = inject(DataService);
  services$ = this.dataService.getServices();

  constructor(private modalCtrl: ModalController, private router: Router) {
    addIcons({ globeOutline, phonePortraitOutline, colorPaletteOutline, hardwareChipOutline, arrowBackOutline });
  }

  async openDetail(service: ServiceItem) {
    const modal = await this.modalCtrl.create({
      component: ServiceDetailModalComponent,
      componentProps: { service }
    });

    await modal.present();

    const { data } = await modal.onWillDismiss();
    if (data?.quote) {
      this.router.navigate(['/quote'], { queryParams: { service: service.title } });
    }
  }
}
