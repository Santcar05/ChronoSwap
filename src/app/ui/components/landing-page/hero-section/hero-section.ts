import { Component, OnInit } from '@angular/core';
import { SpecialButton } from '../../../shared/special-button/special-button';
import { DisabledSpecialButton } from '../../../shared/disabled-special-button/disabled-special-button';
import { ModalInformation } from '../../../shared/modal-information/modal-information';
import { Router } from '@angular/router';
import { LanguageService } from '../../../../services/languages/language-service';

@Component({
  selector: 'app-hero-section',
  imports: [SpecialButton, DisabledSpecialButton, ModalInformation],
  templateUrl: './hero-section.html',
  styleUrl: './hero-section.css',
})
export class HeroSection implements OnInit {
  constructor(private router: Router, private translateService: LanguageService) {}
  showModal = false;

  openModal() {
    this.showModal = true;
  }

  navigateSwapping() {
    // Lógica de navegación a la página de "Start Swapping"
    console.log('Navigating to Start Swapping page');
    this.router.navigate(['/login']);
  }

  navigateHowItWorks() {
    // Lógica de navegación a la página de "How It Works"
    console.log('Navigating to How It Works page');
  }

  ngOnInit() {
    this.translateService.loadTranslations('en');
  }

  toggleLanguage() {
    const nextLang = this.translateService.currentLanguage === 'en' ? 'es' : 'en';

    this.translateService.loadTranslations(nextLang);
  }
}
