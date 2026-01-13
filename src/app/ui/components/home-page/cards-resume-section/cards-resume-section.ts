import { Component } from '@angular/core';
import { SkillcoinBalanceCard } from '../../../shared/cards/skillcoin-balance-card/skillcoin-balance-card';
import { PendingRequestsCard } from '../../../shared/cards/pending-requests-card/pending-requests-card';
import { CreditsUseCase } from '../../../../domain/usecase/credits/CreditsUseCase';
import { AuthStateService } from '../../../../domain/auth/auth-state-service';
import { CommonModule } from '@angular/common';
import { ChatUseCase } from '../../../../domain/usecase/chat/ChatUseCase';
import { SkillRequestStateUseCase } from '../../../../domain/usecase/skill-request-state/SkillRequestStateUseCase';

@Component({
  selector: 'app-cards-resume-section',
  imports: [SkillcoinBalanceCard, PendingRequestsCard, CommonModule],
  templateUrl: './cards-resume-section.html',
  styleUrl: './cards-resume-section.css',
})
export class CardsResumeSection {
  //--------------------------------------------
  // DATA
  //--------------------------------------------
  //Skillcoin Balance Card
  // Access the skillcoin balance data on the parent component
  constructor(
    private creditsUseCase: CreditsUseCase,
    private authStateService: AuthStateService,
    private skillRequestStateUseCase: SkillRequestStateUseCase
  ) {}

  balance: number = 0;
  weeklyEarnings: number = 0;

  countPendingRequests: number = 0;
  ngOnInit() {
    // Example of fetching balance data
    const userId = this.authStateService.getUser()!.id; // Replace with actual user ID retrieval logic
    const credits = this.creditsUseCase.getCreditsByUser(userId!);
    const totalBalance = credits.reduce((sum, credit) => sum + credit.amount, 0);
    this.balance = totalBalance;

    this.weeklyEarnings = this.creditsUseCase.getTotalCreditsForCurrentWeek(userId!);

    this.countPendingRequests = this.skillRequestStateUseCase.getPendingRequestsByUser(
      userId!
    ).length;

    // Count of Pending Requests Card
  }
}
