import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FAQAreaComponent } from './faq-area.component';

describe('FAQAreaComponent', () => {
  let component: FAQAreaComponent;
  let fixture: ComponentFixture<FAQAreaComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FAQAreaComponent]
    });
    fixture = TestBed.createComponent(FAQAreaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
