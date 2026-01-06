import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DiscoverSkillsPage } from './discover-skills-page';

describe('DiscoverSkillsPage', () => {
  let component: DiscoverSkillsPage;
  let fixture: ComponentFixture<DiscoverSkillsPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DiscoverSkillsPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DiscoverSkillsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
