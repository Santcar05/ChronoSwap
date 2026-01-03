import { Component, OnInit } from '@angular/core';
import { SpecialButton } from '../../../shared/special-button/special-button';
import { LanguageService } from '../../../../services/languages/language-service';

@Component({
  selector: 'app-free-account-card',
  imports: [SpecialButton],
  templateUrl: './free-account-card.html',
  styleUrl: './free-account-card.css',
})
export class FreeAccountCard implements OnInit {
  constructor(public translateService: LanguageService) {}
  ngOnInit() {
    this.translateService.loadTranslations('en');
  }

  toggleLanguage() {
    const nextLang = this.translateService.currentLanguage === 'en' ? 'es' : 'en';

    this.translateService.loadTranslations(nextLang);
  }
}
