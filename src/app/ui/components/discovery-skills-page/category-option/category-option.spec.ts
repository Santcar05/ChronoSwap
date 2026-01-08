import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CategoryOption } from './category-option';

describe('CategoryOption', () => {
  let component: CategoryOption;
  let fixture: ComponentFixture<CategoryOption>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CategoryOption]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CategoryOption);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
