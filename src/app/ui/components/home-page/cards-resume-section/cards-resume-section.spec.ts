import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardsResumeSection } from './cards-resume-section';

describe('CardsResumeSection', () => {
  let component: CardsResumeSection;
  let fixture: ComponentFixture<CardsResumeSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardsResumeSection]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardsResumeSection);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
