import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExchangeChatCard } from './exchange-chat-card';

describe('ExchangeChatCard', () => {
  let component: ExchangeChatCard;
  let fixture: ComponentFixture<ExchangeChatCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExchangeChatCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExchangeChatCard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
