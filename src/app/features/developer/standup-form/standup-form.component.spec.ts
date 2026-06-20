import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StandupFormComponent } from './standup-form.component';

describe('StandupFormComponent', () => {
  let component: StandupFormComponent;
  let fixture: ComponentFixture<StandupFormComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [StandupFormComponent]
    });
    fixture = TestBed.createComponent(StandupFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
