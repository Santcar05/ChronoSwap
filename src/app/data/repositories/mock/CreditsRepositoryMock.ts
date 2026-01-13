import { Injectable } from '@angular/core';
import { Credits } from '../../../domain/model/Credits';
import { CreditsRepository } from '../../../domain/repositories/CreditsRepository';
import { CREDITS } from '../../mocks/credits-mock';
@Injectable({ providedIn: 'root' })
export class CreditsMockRepository implements CreditsRepository {
  private credits = [...CREDITS];

  findByUser(userId: number) {
    return this.credits.filter((c) => c.userId === userId);
  }

  findById(id: number) {
    return this.credits.find((c) => c.id === id);
  }

  create(credit: Credits) {
    this.credits.push(credit);
  }
}
