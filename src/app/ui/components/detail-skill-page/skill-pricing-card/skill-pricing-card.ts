import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-skill-pricing-card',
  imports: [CommonModule],
  templateUrl: './skill-pricing-card.html',
  styleUrl: './skill-pricing-card.css',
})
export class SkillPricingCard {
  @Input() price!: number;
  @Input() unit = 'per session';
}
