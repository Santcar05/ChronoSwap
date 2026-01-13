import { Review } from '../model/Review';

export abstract class ReviewRepository {
  abstract findBySkill(skillId: string): Review[];
  abstract findById(id: string): Review | undefined;
  abstract create(review: Review): void;
}
