import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExchangeChatList } from './exchange-chat-list';

describe('ExchangeChatList', () => {
  let component: ExchangeChatList;
  let fixture: ComponentFixture<ExchangeChatList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExchangeChatList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExchangeChatList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
