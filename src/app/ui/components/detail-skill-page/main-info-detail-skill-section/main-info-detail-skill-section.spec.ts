import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MainInfoDetailSkillSection } from './main-info-detail-skill-section';

describe('MainInfoDetailSkillSection', () => {
  let component: MainInfoDetailSkillSection;
  let fixture: ComponentFixture<MainInfoDetailSkillSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MainInfoDetailSkillSection]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MainInfoDetailSkillSection);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
