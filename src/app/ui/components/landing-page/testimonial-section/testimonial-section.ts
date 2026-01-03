import { Component, OnInit } from '@angular/core';
import { FreeAccountCard } from '../free-account-card/free-account-card';
import { LanguageService } from '../../../../services/languages/language-service';

@Component({
  selector: 'app-testimonial-section',
  imports: [FreeAccountCard],
  templateUrl: './testimonial-section.html',
  styleUrl: './testimonial-section.css',
})
export class TestimonialSection implements OnInit{
    constructor(public  translateService: LanguageService) {}
  ngOnInit() {
    this.translateService.loadTranslations('en');
  }

  toggleLanguage() {
    const nextLang = this.translateService.currentLanguage === 'en' ? 'es' : 'en';

    this.translateService.loadTranslations(nextLang);
  }
}
