import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RightInfoSection } from './right-info-section';

describe('RightInfoSection', () => {
  let component: RightInfoSection;
  let fixture: ComponentFixture<RightInfoSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RightInfoSection]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RightInfoSection);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
