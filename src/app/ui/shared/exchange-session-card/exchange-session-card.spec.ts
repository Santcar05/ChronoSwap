import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExchangeSessionCard } from './exchange-session-card';

describe('ExchangeSessionCard', () => {
  let component: ExchangeSessionCard;
  let fixture: ComponentFixture<ExchangeSessionCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExchangeSessionCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExchangeSessionCard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
