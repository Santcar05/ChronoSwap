import { Skill } from '../model/Skill';

export abstract class SkillRepository {
  abstract findAll(): Skill[];
  abstract findById(id: string): Skill | undefined;
  abstract findByCategory(category: string): Skill[];
  abstract create(skill: Skill): void;
  abstract update(id: string, skill: Partial<Skill>): void;
  abstract delete(id: string): void;
}
