import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExchangeChatRoom } from './exchange-chat-room';

describe('ExchangeChatRoom', () => {
  let component: ExchangeChatRoom;
  let fixture: ComponentFixture<ExchangeChatRoom>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExchangeChatRoom]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExchangeChatRoom);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
