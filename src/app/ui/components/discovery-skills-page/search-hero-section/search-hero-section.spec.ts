import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchHeroSection } from './search-hero-section';

describe('SearchHeroSection', () => {
  let component: SearchHeroSection;
  let fixture: ComponentFixture<SearchHeroSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchHeroSection]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SearchHeroSection);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
