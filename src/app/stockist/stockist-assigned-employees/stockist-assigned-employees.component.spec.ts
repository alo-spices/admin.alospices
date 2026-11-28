import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StockistAssignedEmployeesComponent } from './stockist-assigned-employees.component';

describe('StockistAssignedEmployeesComponent', () => {
  let component: StockistAssignedEmployeesComponent;
  let fixture: ComponentFixture<StockistAssignedEmployeesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [StockistAssignedEmployeesComponent]
    });
    fixture = TestBed.createComponent(StockistAssignedEmployeesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
