import { Injectable } from '@angular/core';
import { Skill } from '../../../domain/model/Skill';
import { SkillRepository } from '../../../domain/repositories/SkillRepository';
import { SKILLS } from '../../mocks/skill-mock';
@Injectable({ providedIn: 'root' })
export class SkillMockRepository implements SkillRepository {
  private skills = [...SKILLS];

  findAll() {
    return this.skills;
  }

  findById(id: string) {
    return this.skills.find((s) => s.id === id);
  }

  findByCategory(category: string) {
    return this.skills.filter((s) => s.category === category);
  }

  create(skill: Skill) {
    this.skills.push(skill);
  }

  update(id: string, skill: Partial<Skill>) {
    const index = this.skills.findIndex((s) => s.id === id);
    if (index >= 0) {
      this.skills[index] = { ...this.skills[index], ...skill };
    }
  }

  delete(id: string) {
    this.skills = this.skills.filter((s) => s.id !== id);
  }
}
