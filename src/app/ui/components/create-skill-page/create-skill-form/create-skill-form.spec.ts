import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateSkillForm } from './create-skill-form';

describe('CreateSkillForm', () => {
  let component: CreateSkillForm;
  let fixture: ComponentFixture<CreateSkillForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateSkillForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateSkillForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
