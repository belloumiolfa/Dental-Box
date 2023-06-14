import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServiceSideBarComponent } from './service-side-bar.component';

describe('ServiceSideBarComponent', () => {
  let component: ServiceSideBarComponent;
  let fixture: ComponentFixture<ServiceSideBarComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ServiceSideBarComponent]
    });
    fixture = TestBed.createComponent(ServiceSideBarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
