import { Component, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-info-section',
  imports: [],
  templateUrl: './info-section.html',
  styleUrl: './info-section.css',
})
export class InfoSection {
  // EVITAR QUE EL VIDEO HAGA SONIDO AL CARGAR LA PAGINA
  @ViewChild('bgVideo') bgVideo!: ElementRef<HTMLVideoElement>;

  ngAfterViewInit() {
    const video = this.bgVideo.nativeElement;

    video.muted = true; // fuerza mute
    video.volume = 0; // asegura volumen en 0
    video.play().catch(() => {});
  }
}
