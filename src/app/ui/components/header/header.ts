import { Component, OnInit } from '@angular/core';
import { PrimaryButton } from '../../shared/primary-button/primary-button';
import { SecondaryButton } from '../../shared/secondary-button/secondary-button';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../../services/languages/language-service';
@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, PrimaryButton, SecondaryButton, RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit {
  constructor(public translateService: LanguageService) {}

  ngOnInit() {
    this.translateService.loadTranslations('en');
  }

  toggleLanguage() {
    const nextLang = this.translateService.currentLanguage === 'en' ? 'es' : 'en';

    this.translateService.loadTranslations(nextLang);
  }
}
