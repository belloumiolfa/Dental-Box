import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServiceInfosComponent } from './service-infos.component';

describe('ServiceInfosComponent', () => {
  let component: ServiceInfosComponent;
  let fixture: ComponentFixture<ServiceInfosComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ServiceInfosComponent]
    });
    fixture = TestBed.createComponent(ServiceInfosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
