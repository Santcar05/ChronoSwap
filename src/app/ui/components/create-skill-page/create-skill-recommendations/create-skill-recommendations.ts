import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-create-skill-recommendations',
  imports: [],
  templateUrl: './create-skill-recommendations.html',
  styleUrl: './create-skill-recommendations.css',
})
export class CreateSkillRecommendations {
  @Input() icon!: string;
  @Input() title!: string;
  @Input() text!: string;
}
