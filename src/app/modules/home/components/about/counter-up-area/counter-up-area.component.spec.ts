import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CounterUpAreaComponent } from './counter-up-area.component';

describe('CounterUpAreaComponent', () => {
  let component: CounterUpAreaComponent;
  let fixture: ComponentFixture<CounterUpAreaComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CounterUpAreaComponent]
    });
    fixture = TestBed.createComponent(CounterUpAreaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
