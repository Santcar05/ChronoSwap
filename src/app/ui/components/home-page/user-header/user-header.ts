import { Component, OnInit } from '@angular/core';
import { LanguageService } from '../../../../services/languages/language-service';
import { CommonModule } from '@angular/common';
import { PrimaryButton } from '../../../shared/primary-button/primary-button';
import { SecondaryButton } from '../../../shared/secondary-button/secondary-button';
import { Router, RouterLink } from '@angular/router';
import { AuthStateService } from '../../../../domain/auth/auth-state-service';

@Component({
  selector: 'app-user-header',
  imports: [CommonModule, PrimaryButton, SecondaryButton, RouterLink],
  templateUrl: './user-header.html',
  styleUrl: './user-header.css',
})
export class UserHeader implements OnInit {
  constructor(
    public translateService: LanguageService,
    private authStateService: AuthStateService,
    private router: Router
  ) {}

  ngOnInit() {
    this.translateService.loadTranslations('en');
  }

  toggleLanguage() {
    const nextLang = this.translateService.currentLanguage === 'en' ? 'es' : 'en';

    this.translateService.loadTranslations(nextLang);
  }

  logout() {
    // Implement logout functionality here
    this.authStateService.logout();
    this.router.navigate(['/login']);
  }
}
