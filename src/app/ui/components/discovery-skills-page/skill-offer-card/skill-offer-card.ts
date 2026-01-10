import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-skill-offer-card',
  imports: [CommonModule],
  templateUrl: './skill-offer-card.html',
  styleUrl: './skill-offer-card.css',
})
export class SkillOfferCard {
  constructor(private router: Router) {}
  @Input() image!: string;
  @Input() title!: string;

  // NEW: total providers instead of person name
  @Input() userName!: string;

  @Input() credits!: string; // e.g. "1 Credit", "0.5 Credits"
  @Input() rating!: number;
  @Input() reviews!: number;

  @Input() actionLabel = 'View Details';

  onAction() {
    // Placeholder for action button click handling
    console.log(`Action button clicked for skill: ${this.title}`);

    this.router.navigate(['/detail-skill', this.title]);
  }
}
