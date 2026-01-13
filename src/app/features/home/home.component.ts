import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { SkullRenderDesign } from '../../../theme/tokens';
import { addIcons } from 'ionicons';
import { layersOutline, imagesOutline, documentTextOutline, mailOutline, arrowForwardOutline } from 'ionicons/icons';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, IonicModule],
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
