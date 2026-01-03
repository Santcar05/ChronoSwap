import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { LanguageService } from '../../../../services/languages/language-service';

@Component({
  selector: 'app-info-section',
  imports: [],
  templateUrl: './info-section.html',
  styleUrl: './info-section.css',
})
export class InfoSection implements OnInit {
  // EVITAR QUE EL VIDEO HAGA SONIDO AL CARGAR LA PAGINA
  @ViewChild('bgVideo') bgVideo!: ElementRef<HTMLVideoElement>;

  ngAfterViewInit() {
    const video = this.bgVideo.nativeElement;

    video.muted = true; // fuerza mute
    video.volume = 0; // asegura volumen en 0
    video.play().catch(() => {});
  }
  constructor(public translateService: LanguageService) {}
  ngOnInit() {
    this.translateService.loadTranslations('en');
  }

  toggleLanguage() {
    const nextLang = this.translateService.currentLanguage === 'en' ? 'es' : 'en';

    this.translateService.loadTranslations(nextLang);
  }
}
