import { Component, ElementRef, ViewChild, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { IonContent, IonButton, IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { arrowDownOutline, arrowUpOutline } from 'ionicons/icons';

@Component({
  selector: 'app-onboarding',
  standalone: true,
  imports: [CommonModule, IonContent, IonButton, IonIcon],
  templateUrl: './onboarding.component.html',
  styleUrls: ['./onboarding.component.css']
})
export class OnboardingComponent implements OnInit {
  @ViewChild('slides') slides!: ElementRef;
  isLastSlide = false;

  constructor(private router: Router) {
    addIcons({ arrowDownOutline, arrowUpOutline });
  }

  ngOnInit() {
    // Ensure we start at the top
    if (this.slides?.nativeElement) {
      this.slides.nativeElement.scrollTop = 0;
    }
  }

  nextSlide() {
    const container = this.slides.nativeElement;
    if (this.isLastSlide) {
      container.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const height = container.clientHeight;
      container.scrollBy({ top: height, behavior: 'smooth' });
    }
  }

  onScroll(event: any) {
    const container = event.target;
    // Check if we are near the bottom
    const isBottom = container.scrollHeight - container.scrollTop <= container.clientHeight + 50; 
    this.isLastSlide = isBottom;
  }

  goToHome() {
    this.router.navigate(['/home']);
  }

  goToQuote() {
    this.router.navigate(['/quote']);
  }
}
