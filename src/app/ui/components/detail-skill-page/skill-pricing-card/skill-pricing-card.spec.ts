import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SkillPricingCard } from './skill-pricing-card';

describe('SkillPricingCard', () => {
  let component: SkillPricingCard;
  let fixture: ComponentFixture<SkillPricingCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SkillPricingCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SkillPricingCard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
