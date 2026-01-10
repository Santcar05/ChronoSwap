import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-skill-tags-card',
  imports: [CommonModule],
  templateUrl: './skill-tags-card.html',
  styleUrl: './skill-tags-card.css',
})
export class SkillTagsCard {
  @Input() tags: string[] = [];
}
