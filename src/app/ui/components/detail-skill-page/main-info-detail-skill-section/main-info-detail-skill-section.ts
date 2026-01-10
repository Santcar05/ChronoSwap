import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-main-info-detail-skill-section',
  imports: [CommonModule],
  templateUrl: './main-info-detail-skill-section.html',
  styleUrl: './main-info-detail-skill-section.css',
})
export class MainInfoDetailSkillSection {
  skill = {
    title: 'Learn Angular in 30 Days',
    description:
      'A comprehensive course to master Angular framework. Learn from expert instructors and build real-world projects. Perfect for beginners and experienced developers looking to enhance their skills. Join us today and unlock the power of Angular in your web development journey.Join now and take your web development skills to the next level! ',
    rating: 4.8,
    reviewsCount: 150,
    imageUrl: 'assets/images/angular-course.jpg',
    features: [
      '30 days of content',
      'Hands-on projects',
      'Expert instructors',
      'Certificate of completion',
    ],
    prerequisites: [
      'Basic understanding of HTML, CSS, and JavaScript',
      'Familiarity with TypeScript is a plus',
    ],
  };
}
