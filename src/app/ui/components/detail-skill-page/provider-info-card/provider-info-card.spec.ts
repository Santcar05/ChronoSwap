import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProviderInfoCard } from './provider-info-card';

describe('ProviderInfoCard', () => {
  let component: ProviderInfoCard;
  let fixture: ComponentFixture<ProviderInfoCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProviderInfoCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProviderInfoCard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
