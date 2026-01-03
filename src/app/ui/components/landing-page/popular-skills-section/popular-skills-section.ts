import { Component, OnInit } from '@angular/core';
import { SkillCard } from '../skill-card/skill-card';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../../../services/languages/language-service';

@Component({
  selector: 'app-popular-skills-section',
  imports: [CommonModule, SkillCard],
  templateUrl: './popular-skills-section.html',
  styleUrl: './popular-skills-section.css',
})
export class PopularSkillsSection implements OnInit {
  visibleCards = 3;
  currentIndex = 0;

  skills = [
    {
      category: 'SKILLS.CATEGORIES.TECHNOLOGY',
      title: 'SKILLS.TITLES.WEB_DEV',
      description: 'SKILLS.DESCRIPTIONS.WEB_DEV',
      communityCount: '1,240+',
      icon: '</>',
    },
    {
      category: 'SKILLS.CATEGORIES.DESIGN',
      title: 'SKILLS.TITLES.GRAPHIC_DESIGN',
      description: 'SKILLS.DESCRIPTIONS.GRAPHIC_DESIGN',
      communityCount: '1,240+',
      icon: '</>',
    },
    {
      category: 'SKILLS.CATEGORIES.BUSINESS',
      title: 'SKILLS.TITLES.ENTREPRENEURSHIP',
      description: 'SKILLS.DESCRIPTIONS.ENTREPRENEURSHIP',
      communityCount: '1,240+',
      icon: '</>',
    },
    {
      category: 'SKILLS.CATEGORIES.MARKETING',
      title: 'SKILLS.TITLES.DIGITAL_MARKETING',
      description: 'SKILLS.DESCRIPTIONS.DIGITAL_MARKETING',
      communityCount: '1,240+',
      icon: '</>',
    },
    {
      category: 'SKILLS.CATEGORIES.DEVELOPMENT',
      title: 'SKILLS.TITLES.SOFTWARE_DEV',
      description: 'SKILLS.DESCRIPTIONS.SOFTWARE_DEV',
      communityCount: '1,240+',
      icon: '</>',
    },
    {
      category: 'SKILLS.CATEGORIES.PHOTOGRAPHY',
      title: 'SKILLS.TITLES.PHOTOGRAPHY',
      description: 'SKILLS.DESCRIPTIONS.PHOTOGRAPHY',
      communityCount: '1,240+',
      icon: '</>',
    },
  ];

  next() {
    if (this.currentIndex < this.skills.length - this.visibleCards) {
      this.currentIndex++;
    } else {
      this.currentIndex = 0; // loop
    }
  }

  prev() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
    } else {
      this.currentIndex = this.skills.length - this.visibleCards;
    }
  }

  //
  constructor(public translateService: LanguageService) {}
  ngOnInit() {
    this.translateService.loadTranslations('en');
  }

  toggleLanguage() {
    const nextLang = this.translateService.currentLanguage === 'en' ? 'es' : 'en';

    this.translateService.loadTranslations(nextLang);
  }
}
