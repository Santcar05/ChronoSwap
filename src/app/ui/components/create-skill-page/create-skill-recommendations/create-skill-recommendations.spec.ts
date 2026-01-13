import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateSkillRecommendations } from './create-skill-recommendations';

describe('CreateSkillRecommendations', () => {
  let component: CreateSkillRecommendations;
  let fixture: ComponentFixture<CreateSkillRecommendations>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateSkillRecommendations]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateSkillRecommendations);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
