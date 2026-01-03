import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DisabledSpecialButton } from './disabled-special-button';

describe('DisabledSpecialButton', () => {
  let component: DisabledSpecialButton;
  let fixture: ComponentFixture<DisabledSpecialButton>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DisabledSpecialButton]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DisabledSpecialButton);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
