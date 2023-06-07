import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeaderMiddleAreaComponent } from './header-middle-area.component';

describe('HeaderMiddleAreaComponent', () => {
  let component: HeaderMiddleAreaComponent;
  let fixture: ComponentFixture<HeaderMiddleAreaComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HeaderMiddleAreaComponent]
    });
    fixture = TestBed.createComponent(HeaderMiddleAreaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
