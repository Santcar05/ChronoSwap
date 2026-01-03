import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
@Injectable({
  providedIn: 'root',
})
export class LanguageService {
  private translations: any = {};
  private currentLang: string = 'en';

  constructor(private http: HttpClient) {}

  loadTranslations(lang: string) {
    this.currentLang = lang;

    this.http.get<any>(`i18n/${lang}.json`).subscribe((data) => {
      this.translations = data;
    });
  }

  translate(key: string): string {
    return key.split('.').reduce((obj, k) => (obj ? obj[k] : null), this.translations) || key;
  }

  get currentLanguage(): string {
    return this.currentLang;
  }
}
