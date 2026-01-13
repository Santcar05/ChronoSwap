import { Credits } from '../../domain/model/Credits';
export const CREDITS: Credits[] = [
  {
    id: 1,
    userId: 1,
    amount: 5,
    date: new Date('2024-01-05'),
  },
  {
    id: 2,
    userId: 1,
    amount: 1,
    date: new Date('2024-01-10'),
  },
  {
    id: 3,
    userId: 2,
    amount: 3,
    date: new Date('2024-01-08'),
  },
  // New credits entries by the user 1 between 12/01/2026 and 15/01/2026
  {
    id: 4,
    userId: 1,
    amount: 2,
    date: new Date('2026-01-12'),
  },
  {
    id: 5,
    userId: 1,
    amount: 1,
    date: new Date('2026-01-13'),
  },
  {
    id: 6,
    userId: 1,
    amount: 1,
    date: new Date('2026-01-14'),
  },
  {
    id: 7,
    userId: 1,
    amount: 1,
    date: new Date('2026-01-15'),
  },
];
