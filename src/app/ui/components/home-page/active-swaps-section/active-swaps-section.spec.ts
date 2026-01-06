import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActiveSwapsSection } from './active-swaps-section';

describe('ActiveSwapsSection', () => {
  let component: ActiveSwapsSection;
  let fixture: ComponentFixture<ActiveSwapsSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ActiveSwapsSection]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ActiveSwapsSection);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
