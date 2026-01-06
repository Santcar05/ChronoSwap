import { Component } from '@angular/core';
import { RecommendedCards } from '../../../shared/cards/recommended-cards/recommended-cards';

@Component({
  selector: 'app-recommended-skills-section',
  imports: [RecommendedCards],
  templateUrl: './recommended-skills-section.html',
  styleUrl: './recommended-skills-section.css',
})
export class RecommendedSkillsSection {
  skills = [
    {
      image: 'assets/images/skills/angular.png',
      title: 'Mastering Angular',
      author: 'John Doe',
      category: 'Web Development',
      pricePerHour: 1.0,
      rating: 4.9,
    },
    {
      image: 'assets/images/skills/python.png',
      title: 'Python for Data Science',
      author: 'Jane Smith',
      category: 'Data Science',
      pricePerHour: 1.5,
      rating: 4.7,
    },
  ];
  selectSkill(skill: any) {
    console.log('Selected skill:', skill);
  }
  goToSkillDetail() {
    console.log('Go to skill detail');
  }
}
