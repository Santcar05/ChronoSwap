import { Component } from '@angular/core';
import { RightInfoSection } from '../../components/detail-skill-page/right-info-section/right-info-section';
import { CommonModule } from '@angular/common';
import { MainInfoDetailSkillSection } from '../../components/detail-skill-page/main-info-detail-skill-section/main-info-detail-skill-section';

@Component({
  selector: 'app-detail-skill-page',
  imports: [RightInfoSection, CommonModule, MainInfoDetailSkillSection],
  templateUrl: './detail-skill-page.html',
  styleUrl: './detail-skill-page.css',
})
export class DetailSkillPage {}
