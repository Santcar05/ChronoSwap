import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CreateSkillForm } from '../../components/create-skill-page/create-skill-form/create-skill-form';
import { CreateSkillRecommendations } from '../../components/create-skill-page/create-skill-recommendations/create-skill-recommendations';

@Component({
  selector: 'app-create-skill-page',
  imports: [CommonModule, FormsModule, CreateSkillForm, CreateSkillRecommendations],
  templateUrl: './create-skill-page.html',
  styleUrl: './create-skill-page.css',
})
export class CreateSkillPage {
  recommendations = [
    {
      icon: '🎯',
      title: 'Be specific with your title',
      text: 'Clear titles help users quickly understand what you offer and who it is for.',
    },
    {
      icon: '📝',
      title: 'Explain what happens in a session',
      text: 'Describe how you teach, what tools you use, and how learners will benefit.',
    },
    {
      icon: '⏱️',
      title: 'Set realistic session duration',
      text: 'Most users prefer sessions between 30 and 60 minutes.',
    },
  ];
}
