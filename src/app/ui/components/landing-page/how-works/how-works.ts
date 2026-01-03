import { Component, OnInit } from '@angular/core';
import { ProcessCard } from '../process-card/process-card';
import { TranslateService } from '@ngx-translate/core';
import { LanguageService } from '../../../../services/languages/language-service';

@Component({
  selector: 'app-how-works',
  imports: [ProcessCard],
  templateUrl: './how-works.html',
  styleUrl: './how-works.css',
})
export class HowWorks implements OnInit {
  constructor(private translateService: LanguageService) {}
  ngOnInit() {
    this.translateService.loadTranslations('en');
  }

  toggleLanguage() {
    const nextLang = this.translateService.currentLanguage === 'en' ? 'es' : 'en';

    this.translateService.loadTranslations(nextLang);
  }
}
