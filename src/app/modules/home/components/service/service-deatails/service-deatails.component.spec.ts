import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServiceDeatailsComponent } from './service-deatails.component';

describe('ServiceDeatailsComponent', () => {
  let component: ServiceDeatailsComponent;
  let fixture: ComponentFixture<ServiceDeatailsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ServiceDeatailsComponent]
    });
    fixture = TestBed.createComponent(ServiceDeatailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
