import { Component, inject, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonSegment, IonSegmentButton, IonLabel, IonGrid, IonRow, IonCol, IonCard, IonImg, IonCardContent, IonCardTitle, IonCardSubtitle, IonIcon } from '@ionic/angular/standalone';
import { DataService } from '../../core/services/data.service';
import { addIcons } from 'ionicons';
import { arrowBackOutline, pricetagsOutline } from 'ionicons/icons';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [CommonModule, IonContent, IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonSegment, IonSegmentButton, IonLabel, IonGrid, IonRow, IonCol, IonCard, IonImg, IonCardContent, IonCardTitle, IonCardSubtitle, IonIcon],
  templateUrl: './portfolio.component.html',
  styleUrls: ['./portfolio.component.css']
})
export class PortfolioComponent {
  dataService = inject(DataService);
  items = signal<any[]>([]);
  filter = signal('All');

  constructor() {
    addIcons({ arrowBackOutline, pricetagsOutline });
    this.dataService.getPortfolio().subscribe(data => this.items.set(data));
  }

  setFilter(event: any) {
    this.filter.set(event.detail.value);
  }

  filteredItems = computed(() => {
    const f = this.filter();
    return f === 'All' ? this.items() : this.items().filter(i => i.category === f);
  });
}
