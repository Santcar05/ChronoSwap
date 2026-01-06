import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecommendedCards } from './recommended-cards';

describe('RecommendedCards', () => {
  let component: RecommendedCards;
  let fixture: ComponentFixture<RecommendedCards>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecommendedCards]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RecommendedCards);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
