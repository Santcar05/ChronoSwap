import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SkillTagsCard } from './skill-tags-card';

describe('SkillTagsCard', () => {
  let component: SkillTagsCard;
  let fixture: ComponentFixture<SkillTagsCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SkillTagsCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SkillTagsCard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
