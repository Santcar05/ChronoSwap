import { Injectable, REQUEST } from '@angular/core';
import { SkillRequestStateRepository } from '../../../domain/repositories/SkillRequestStateRepository';
import { SkillRequestState } from '../../../domain/model/SkillRequestState';
import { SKILL_REQUEST_STATES } from '../../mocks/skill-request-state-mock';

@Injectable({ providedIn: 'root' })
export class SkillRequestStateMockRepository implements SkillRequestStateRepository {
  private skillRequestStates: SkillRequestState[] = SKILL_REQUEST_STATES;

  findAll(): SkillRequestState[] {
    return this.skillRequestStates;
  }
  findById(id: number): SkillRequestState | undefined {
    return this.skillRequestStates.find((s) => s.id === id);
  }
  create(state: SkillRequestState): void {
    this.skillRequestStates.push(state);
  }
  update(id: number, state: Partial<SkillRequestState>): void {
    const skillRequestState = this.skillRequestStates.find((s) => s.id === id);
    if (skillRequestState) {
      Object.assign(skillRequestState, state);
    }
  }
  delete(id: number): void {
    this.skillRequestStates = this.skillRequestStates.filter((s) => s.id !== id);
  }
}
