export interface SkillRequestState {
  id: number;
  skillRequestId: number;
  state: 'PENDING' | 'APPROVED' | 'REJECTED';
  date: Date;
  requesterId: number;
}
