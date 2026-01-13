import { Injectable } from '@angular/core';
import { Review } from '../../../domain/model/Review';
import { ReviewRepository } from '../../../domain/repositories/ReviewRepository';
import { REVIEWS } from '../../mocks/review-mock';

@Injectable({ providedIn: 'root' })
export class ReviewMockRepository implements ReviewRepository {
  private reviews = [...REVIEWS];

  findBySkill(skillId: string) {
    return this.reviews.filter((r) => r.skillId === skillId);
  }

  findById(id: string) {
    return this.reviews.find((r) => r.id === id);
  }

  create(review: Review) {
    this.reviews.push(review);
  }
}
