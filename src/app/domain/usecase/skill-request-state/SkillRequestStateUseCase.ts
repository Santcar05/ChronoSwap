import { Injectable } from '@angular/core';
import { SkillRequestStateRepository } from '../../repositories/SkillRequestStateRepository';
import { SkillRequestState } from '../../model/SkillRequestState';

@Injectable({ providedIn: 'root' })
export class SkillRequestStateUseCase {
  constructor(private repo: SkillRequestStateRepository) {}

  getAllStates() {
    return this.repo.findAll();
  }

  getStateById(id: number) {
    return this.repo.findById(id);
  }

  addState(state: SkillRequestState) {
    this.repo.create(state);
  }

  updateState(id: number, state: Partial<SkillRequestState>) {
    this.repo.update(id, state);
  }

  deleteState(id: number) {
    this.repo.delete(id);
  }

  // Find all pending skill request states by user ID
  getPendingRequestsByUser(userId: number): SkillRequestState[] {
    return this.repo
      .findAll()
      .filter((state) => state.requesterId === userId && state.state === 'PENDING');
  }
}
