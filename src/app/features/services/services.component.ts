import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ModalController } from '@ionic/angular';
import { Router } from '@angular/router';
import { DataService, ServiceItem } from '../../core/services/data.service';
import { addIcons } from 'ionicons';
import { globeOutline, phonePortraitOutline, colorPaletteOutline, hardwareChipOutline, closeOutline, checkmarkCircleOutline, arrowBackOutline } from 'ionicons/icons';

@Component({
  selector: 'app-service-detail-modal',
  standalone: true,
  imports: [CommonModule, IonicModule],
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
  imports: [CommonModule, IonicModule],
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
