import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PopularSkillsSection } from './popular-skills-section';

describe('PopularSkillsSection', () => {
  let component: PopularSkillsSection;
  let fixture: ComponentFixture<PopularSkillsSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PopularSkillsSection]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PopularSkillsSection);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
