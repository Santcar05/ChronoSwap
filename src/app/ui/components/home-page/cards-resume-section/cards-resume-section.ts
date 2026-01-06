import { Component } from '@angular/core';
import { SkillcoinBalanceCard } from '../../../shared/cards/skillcoin-balance-card/skillcoin-balance-card';
import { PendingRequestsCard } from '../../../shared/cards/pending-requests-card/pending-requests-card';

@Component({
  selector: 'app-cards-resume-section',
  imports: [SkillcoinBalanceCard, PendingRequestsCard],
  templateUrl: './cards-resume-section.html',
  styleUrl: './cards-resume-section.css',
})
export class CardsResumeSection {}
