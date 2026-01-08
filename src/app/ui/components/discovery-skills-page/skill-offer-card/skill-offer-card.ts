import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-skill-offer-card',
  imports: [CommonModule],
  templateUrl: './skill-offer-card.html',
  styleUrl: './skill-offer-card.css',
})
export class SkillOfferCard {
  @Input() image!: string;
  @Input() title!: string;

  // NEW: total providers instead of person name
  @Input() userName!: string;

  @Input() credits!: string; // e.g. "1 Credit", "0.5 Credits"
  @Input() rating!: number;
  @Input() reviews!: number;

  @Input() actionLabel = 'View Details';
}
