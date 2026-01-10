import { Component } from '@angular/core';
import { ProviderInfoCard } from '../provider-info-card/provider-info-card';
import { SkillPricingCard } from '../skill-pricing-card/skill-pricing-card';
import { SkillTagsCard } from '../skill-tags-card/skill-tags-card';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-right-detail-skill-info-section',
  imports: [ProviderInfoCard, SkillPricingCard, SkillTagsCard, CommonModule],
  templateUrl: './right-info-section.html',
  styleUrl: './right-info-section.css',
})
export class RightInfoSection {}
