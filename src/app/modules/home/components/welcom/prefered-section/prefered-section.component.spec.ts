import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PreferedSectionComponent } from './prefered-section.component';

describe('PreferedSectionComponent', () => {
  let component: PreferedSectionComponent;
  let fixture: ComponentFixture<PreferedSectionComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PreferedSectionComponent]
    });
    fixture = TestBed.createComponent(PreferedSectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
