import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailSkillPage } from './detail-skill-page';

describe('DetailSkillPage', () => {
  let component: DetailSkillPage;
  let fixture: ComponentFixture<DetailSkillPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailSkillPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetailSkillPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
