import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HowWorks } from './how-works';

describe('HowWorks', () => {
  let component: HowWorks;
  let fixture: ComponentFixture<HowWorks>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HowWorks]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HowWorks);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
