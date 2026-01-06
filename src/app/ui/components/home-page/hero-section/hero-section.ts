import { Component, OnInit } from '@angular/core';
import { LanguageService } from '../../../../services/languages/language-service';
import { PrimaryButton } from '../../../shared/primary-button/primary-button';

@Component({
  selector: 'app-home-hero-section',
  imports: [PrimaryButton],
  templateUrl: './hero-section.html',
  styleUrl: './hero-section.css',
})
export class HomeHeroSection implements OnInit {
  constructor(public translateService: LanguageService) {}

  ngOnInit() {
    this.translateService.loadTranslations('en');
  }

  toggleLanguage() {
    const nextLang = this.translateService.currentLanguage === 'en' ? 'es' : 'en';

    this.translateService.loadTranslations(nextLang);
  }
}
