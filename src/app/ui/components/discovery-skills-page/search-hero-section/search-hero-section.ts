import { Component, OnInit } from '@angular/core';
import { LanguageService } from '../../../../services/languages/language-service';
import { SpecialButton } from '../../../shared/special-button/special-button';
import { SpecialInput } from '../../../shared/input/special-input/special-input';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-hero-section',
  imports: [SpecialButton, SpecialInput, CommonModule, FormsModule],
  templateUrl: './search-hero-section.html',
  styleUrl: './search-hero-section.css',
})
export class SearchHeroSection implements OnInit {
  constructor(public translateService: LanguageService) {}

  skill: string = '';
  ngOnInit() {
    this.translateService.loadTranslations('en');
  }

  toggleLanguage() {
    const nextLang = this.translateService.currentLanguage === 'en' ? 'es' : 'en';

    this.translateService.loadTranslations(nextLang);
  }

  search() {}
}
