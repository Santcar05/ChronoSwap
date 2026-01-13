import { SkillRequestState } from '../model/SkillRequestState';

export abstract class SkillRequestStateRepository {
  abstract findAll(): SkillRequestState[];
  abstract findById(id: number): SkillRequestState | undefined;
  abstract create(state: SkillRequestState): void;
  abstract update(id: number, state: Partial<SkillRequestState>): void;
  abstract delete(id: number): void;
}
