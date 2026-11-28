import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StockistsListComponent } from './stockists-list.component';

describe('StockistsListComponent', () => {
  let component: StockistsListComponent;
  let fixture: ComponentFixture<StockistsListComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [StockistsListComponent]
    });
    fixture = TestBed.createComponent(StockistsListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
