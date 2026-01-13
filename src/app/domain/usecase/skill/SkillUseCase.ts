import { Injectable, inject } from '@angular/core';
import { Skill } from '../../model/Skill';
import { SkillRepository } from '../../repositories/SkillRepository';

@Injectable({ providedIn: 'root' })
export class SkillUseCase {
  constructor(private repo: SkillRepository = inject(SkillRepository)) {}
  getAllSkills(): Skill[] {
    return this.repo.findAll();
  }

  getSkillById(id: string) {
    return this.repo.findById(id);
  }

  getSkillsByCategory(category: string): Skill[] {
    return this.repo.findByCategory(category);
  }

  createSkill(skill: Skill) {
    this.repo.create(skill);
  }

  updateSkill(id: string, skill: Partial<Skill>) {
    this.repo.update(id, skill);
  }

  deleteSkill(id: string) {
    this.repo.delete(id);
  }
}
