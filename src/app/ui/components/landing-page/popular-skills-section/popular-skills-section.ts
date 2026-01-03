import { Component } from '@angular/core';
import { SkillCard } from '../skill-card/skill-card';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-popular-skills-section',
  imports: [CommonModule, SkillCard],
  templateUrl: './popular-skills-section.html',
  styleUrl: './popular-skills-section.css',
})
export class PopularSkillsSection {
  visibleCards = 3;
  currentIndex = 0;

  skills = [
    {
      category: 'Technology',
      title: 'Web Development',
      description:
        'Master HTML, CSS, React, and more. Find mentors for code reviews or build a portfolio project together.',
      communityCount: '1,240+',
      icon: '</>',
    },
    {
      category: 'Design',
      title: 'Graphic Design',
      description:
        'Learn the fundamentals of graphic design and create stunning visuals for your projects.',
      communityCount: '1,240+',
      icon: '</>',
    },
    {
      category: 'Business',
      title: 'Entrepreneurship',
      description:
        'Learn the secrets of entrepreneurship and start your own business with confidence.',
      communityCount: '1,240+',
      icon: '</>',
    },
    {
      category: 'Marketing',
      title: 'Digital Marketing',
      description: 'Unlock the power of digital marketing and grow your business online.',
      communityCount: '1,240+',
      icon: '</>',
    },
    {
      category: 'Development',
      title: 'Software Development',
      description: 'Master the art of software development and create innovative solutions.',
      communityCount: '1,240+',
      icon: '</>',
    },
    {
      category: 'Photography',
      title: 'Photography Basics',
      description: 'Capture stunning photos and learn the essentials of photography.',
      communityCount: '1,240+',
      icon: '</>',
    },
  ];

  next() {
    if (this.currentIndex < this.skills.length - this.visibleCards) {
      this.currentIndex++;
    } else {
      this.currentIndex = 0; // loop
    }
  }

  prev() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
    } else {
      this.currentIndex = this.skills.length - this.visibleCards;
    }
  }
}
