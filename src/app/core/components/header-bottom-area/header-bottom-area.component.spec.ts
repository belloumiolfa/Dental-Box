import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeaderBottomAreaComponent } from './header-bottom-area.component';

describe('HeaderBottomAreaComponent', () => {
  let component: HeaderBottomAreaComponent;
  let fixture: ComponentFixture<HeaderBottomAreaComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HeaderBottomAreaComponent]
    });
    fixture = TestBed.createComponent(HeaderBottomAreaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
