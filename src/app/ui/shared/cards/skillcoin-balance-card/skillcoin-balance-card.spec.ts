import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SkillcoinBalanceCard } from './skillcoin-balance-card';

describe('SkillcoinBalanceCard', () => {
  let component: SkillcoinBalanceCard;
  let fixture: ComponentFixture<SkillcoinBalanceCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SkillcoinBalanceCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SkillcoinBalanceCard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
