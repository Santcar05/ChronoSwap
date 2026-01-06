import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TopNeighborsCard } from './top-neighbors-card';

describe('TopNeighborsCard', () => {
  let component: TopNeighborsCard;
  let fixture: ComponentFixture<TopNeighborsCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TopNeighborsCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TopNeighborsCard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
