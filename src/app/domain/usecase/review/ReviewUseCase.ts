import { Injectable, inject } from '@angular/core';
import { ReviewRepository } from '../../repositories/ReviewRepository';
import { Review } from '../../model/Review';

@Injectable({ providedIn: 'root' })
export class ReviewUseCase {
  constructor(private repo: ReviewRepository = inject(ReviewRepository)) {}
  getReviewsBySkill(skillId: string): Review[] {
    return this.repo.findBySkill(skillId);
  }

  getReviewById(id: string) {
    return this.repo.findById(id);
  }

  createReview(review: Review) {
    this.repo.create(review);
  }
}
