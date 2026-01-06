import { Component } from '@angular/core';
import { HomeHeroSection } from '../../components/home-page/hero-section/hero-section';
import { CardsResumeSection } from '../../components/home-page/cards-resume-section/cards-resume-section';
import { ActiveSwapsSection } from '../../components/home-page/active-swaps-section/active-swaps-section';
import { TopNeighborsCard } from '../../shared/cards/top-neighbors-card/top-neighbors-card';
import { ActionCard } from '../../shared/cards/action-card/action-card';
import { RecommendedSkillsSection } from '../../components/home-page/recommended-skills-section/recommended-skills-section';

@Component({
  selector: 'app-home-page',
  imports: [
    HomeHeroSection,
    CardsResumeSection,
    ActiveSwapsSection,
    TopNeighborsCard,
    ActionCard,
    RecommendedSkillsSection,
  ],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePage {
  constructor() {}

  goToHistory() {
    console.log('Navigating to history...');
  }

  createRequest() {
    console.log('Creating request...');
  }
}
