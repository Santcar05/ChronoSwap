import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-skill-card',
  imports: [CommonModule],
  templateUrl: './skill-card.html',
  styleUrl: './skill-card.css',
})
export class SkillCard {
  @Input() category = 'Technology';
  @Input() title = 'Web Development';
  @Input() description =
    'Master HTML, CSS, React, and more. Find mentors for code reviews or build a portfolio project together.';
  @Input() communityCount = '1,240+';
  @Input() icon = '</>';
}
