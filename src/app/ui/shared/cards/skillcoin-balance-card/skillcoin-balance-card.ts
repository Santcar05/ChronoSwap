import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-skillcoin-balance-card',
  imports: [CommonModule],
  templateUrl: './skillcoin-balance-card.html',
  styleUrl: './skillcoin-balance-card.css',
})
export class SkillcoinBalanceCard {
  @Input() balance!: number;
  @Input() unit: string = 'SC';
  @Input() weeklyEarnings?: number;
}
