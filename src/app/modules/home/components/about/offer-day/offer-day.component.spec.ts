import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OfferDayComponent } from './offer-day.component';

describe('OfferDayComponent', () => {
  let component: OfferDayComponent;
  let fixture: ComponentFixture<OfferDayComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [OfferDayComponent]
    });
    fixture = TestBed.createComponent(OfferDayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
