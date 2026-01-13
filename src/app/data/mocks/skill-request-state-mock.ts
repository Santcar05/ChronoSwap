import { SkillRequestState } from '../../domain/model/SkillRequestState';

export const SKILL_REQUEST_STATES: SkillRequestState[] = [
  {
    id: 1,
    skillRequestId: 1,
    state: 'PENDING',
    date: new Date('2024-01-15T10:00:00Z'),
    requesterId: 2,
  },
  {
    id: 2,
    skillRequestId: 2,
    state: 'APPROVED',
    date: new Date('2024-01-16T11:30:00Z'),
    requesterId: 1,
  },
  {
    id: 3,
    skillRequestId: 3,
    state: 'REJECTED',
    date: new Date('2024-01-17T14:45:00Z'),
    requesterId: 3,
  },
  {
    id: 4,
    skillRequestId: 4,
    state: 'PENDING',
    date: new Date('2024-01-18T09:20:00Z'),
    requesterId: 1,
  },
];
