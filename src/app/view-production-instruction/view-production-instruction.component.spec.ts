import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewProductionInstructionComponent } from './view-production-instruction.component';

describe('ViewProductionInstructionComponent', () => {
  let component: ViewProductionInstructionComponent;
  let fixture: ComponentFixture<ViewProductionInstructionComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ViewProductionInstructionComponent]
    });
    fixture = TestBed.createComponent(ViewProductionInstructionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
