import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PendingRequestsCard } from './pending-requests-card';

describe('PendingRequestsCard', () => {
  let component: PendingRequestsCard;
  let fixture: ComponentFixture<PendingRequestsCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PendingRequestsCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PendingRequestsCard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
