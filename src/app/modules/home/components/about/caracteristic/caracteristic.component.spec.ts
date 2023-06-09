import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CaracteristicComponent } from './caracteristic.component';

describe('CaracteristicComponent', () => {
  let component: CaracteristicComponent;
  let fixture: ComponentFixture<CaracteristicComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CaracteristicComponent]
    });
    fixture = TestBed.createComponent(CaracteristicComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
