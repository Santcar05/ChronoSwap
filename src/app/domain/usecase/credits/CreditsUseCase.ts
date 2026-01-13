import { Injectable, inject } from '@angular/core';
import { Credits } from '../../model/Credits';
import { CreditsRepository } from '../../repositories/CreditsRepository';

@Injectable({ providedIn: 'root' })
export class CreditsUseCase {
  constructor(private repo: CreditsRepository = inject(CreditsRepository)) {}
  getCreditsByUser(userId: number): Credits[] {
    return this.repo.findByUser(userId);
  }

  getCreditById(id: number) {
    return this.repo.findById(id);
  }

  addCredit(credit: Credits) {
    this.repo.create(credit);
  }

  // find total credits for a user in the current week
  getTotalCreditsForCurrentWeek(userId: number): number {
    const credits = this.repo.findByUser(userId);
    const today = new Date();
    const startOfWeek = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate() - today.getDay()
    );
    const endOfWeek = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate() - today.getDay() + 6
    );
    const totalCredits = credits
      .filter((credit) => credit.date >= startOfWeek && credit.date <= endOfWeek)
      .reduce((total, credit) => total + credit.amount, 0);
    return totalCredits;
  }
}
