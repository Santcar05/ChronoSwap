import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SkillsResultsSection } from './skills-results-section';

describe('SkillsResultsSection', () => {
  let component: SkillsResultsSection;
  let fixture: ComponentFixture<SkillsResultsSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SkillsResultsSection]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SkillsResultsSection);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
