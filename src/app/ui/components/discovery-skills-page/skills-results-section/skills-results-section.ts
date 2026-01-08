import { Component } from '@angular/core';
import { SkillOfferCard } from '../skill-offer-card/skill-offer-card';

@Component({
  selector: 'app-skills-results-section',
  imports: [SkillOfferCard],
  templateUrl: './skills-results-section.html',
  styleUrl: './skills-results-section.css',
})
export class SkillsResultsSection {}
