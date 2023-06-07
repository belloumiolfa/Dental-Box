import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeaderTopAreaComponent } from './header-top-area.component';

describe('HeaderTopAreaComponent', () => {
  let component: HeaderTopAreaComponent;
  let fixture: ComponentFixture<HeaderTopAreaComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HeaderTopAreaComponent]
    });
    fixture = TestBed.createComponent(HeaderTopAreaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
