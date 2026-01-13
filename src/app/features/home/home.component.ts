import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonGrid, IonRow, IonCol, IonCard, IonCardHeader, IonCardSubtitle, IonCardTitle, IonCardContent, IonIcon } from '@ionic/angular/standalone';
import { SkullRenderDesign } from '../../../theme/tokens';
import { addIcons } from 'ionicons';
import { layersOutline, imagesOutline, documentTextOutline, mailOutline, arrowForwardOutline } from 'ionicons/icons';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, IonContent, IonHeader, IonTitle, IonToolbar, IonGrid, IonRow, IonCol, IonCard, IonCardHeader, IonCardSubtitle, IonCardTitle, IonCardContent, IonIcon],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  constructor(private router: Router) {
    addIcons({ layersOutline, imagesOutline, documentTextOutline, mailOutline, arrowForwardOutline });
  }

  navigateTo(path: string) {
    this.router.navigate([path]);
  }
}
