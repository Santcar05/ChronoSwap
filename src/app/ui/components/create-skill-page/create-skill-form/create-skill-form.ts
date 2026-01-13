import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-create-skill-form',
  imports: [CommonModule, FormsModule],
  templateUrl: './create-skill-form.html',
  styleUrl: './create-skill-form.css',
})
export class CreateSkillForm {
  categories = ['Technology', 'Design', 'Music', 'Business', 'Languages'];
  levels = ['Beginner', 'Intermediate', 'Advanced'];
  availability = ['Weekdays', 'Weekends', 'Evenings'];

  tagInput = '';

  skill = {
    category: '',
    title: '',
    description: '',
    duration: '60',
    credits: 1,
    level: 'Beginner',
    tags: [] as string[],
    availability: [] as string[],
  };

  addTag(event: Event) {
    event.preventDefault();
    if (this.tagInput.trim()) {
      this.skill.tags.push(this.tagInput.trim());
      this.tagInput = '';
    }
  }

  removeTag(tag: string) {
    this.skill.tags = this.skill.tags.filter((t) => t !== tag);
  }

  toggleAvailability(value: string) {
    const i = this.skill.availability.indexOf(value);
    i >= 0 ? this.skill.availability.splice(i, 1) : this.skill.availability.push(value);
  }

  submit() {
    console.log('Skill created:', this.skill);
  }
}
