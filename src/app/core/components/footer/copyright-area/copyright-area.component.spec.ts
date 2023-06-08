import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CopyrightAreaComponent } from './copyright-area.component';

describe('CopyrightAreaComponent', () => {
  let component: CopyrightAreaComponent;
  let fixture: ComponentFixture<CopyrightAreaComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CopyrightAreaComponent]
    });
    fixture = TestBed.createComponent(CopyrightAreaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
