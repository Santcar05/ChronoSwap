import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecommendedSkillsSection } from './recommended-skills-section';

describe('RecommendedSkillsSection', () => {
  let component: RecommendedSkillsSection;
  let fixture: ComponentFixture<RecommendedSkillsSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecommendedSkillsSection]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RecommendedSkillsSection);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
