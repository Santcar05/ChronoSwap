import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-provider-info-card',
  imports: [CommonModule],
  templateUrl: './provider-info-card.html',
  styleUrl: './provider-info-card.css',
})
export class ProviderInfoCard {
  @Input() name!: string;
  @Input() role!: string;
  @Input() successRate!: number;
  @Input() exchanges!: number;
  @Input() responseTime!: string;
  @Input() availability: string[] = [];
}
