import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalInformation } from './modal-information';

describe('ModalInformation', () => {
  let component: ModalInformation;
  let fixture: ComponentFixture<ModalInformation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModalInformation]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModalInformation);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
