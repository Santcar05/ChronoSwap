import { Review } from '../../domain/model/Review';
export const REVIEWS: Review[] = [
  {
    id: 'review-1',
    reviewerId: 'santiago@chronoswap.com',
    skillId: 'skill-1',
    rating: 5,
    comment: 'Amazing explanation and real-world examples!',
    date: new Date('2024-01-15'),
  },
  {
    id: 'review-2',
    reviewerId: 'carlos@chronoswap.com',
    skillId: 'skill-3',
    rating: 4,
    comment: 'Very insightful session.',
    date: new Date('2024-01-18'),
  },
];
