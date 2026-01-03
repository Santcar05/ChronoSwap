import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FreeAccountCard } from './free-account-card';

describe('FreeAccountCard', () => {
  let component: FreeAccountCard;
  let fixture: ComponentFixture<FreeAccountCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FreeAccountCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FreeAccountCard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
