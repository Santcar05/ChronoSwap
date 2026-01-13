import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyExchanges } from './my-exchanges';

describe('MyExchanges', () => {
  let component: MyExchanges;
  let fixture: ComponentFixture<MyExchanges>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyExchanges]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MyExchanges);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
