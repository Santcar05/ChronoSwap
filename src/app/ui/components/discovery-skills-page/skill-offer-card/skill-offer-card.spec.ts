import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SkillOfferCard } from './skill-offer-card';

describe('SkillOfferCard', () => {
  let component: SkillOfferCard;
  let fixture: ComponentFixture<SkillOfferCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SkillOfferCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SkillOfferCard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
