import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StockReciveUpdateComponent } from './stock-recive-update.component';

describe('StockReciveUpdateComponent', () => {
  let component: StockReciveUpdateComponent;
  let fixture: ComponentFixture<StockReciveUpdateComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [StockReciveUpdateComponent]
    });
    fixture = TestBed.createComponent(StockReciveUpdateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
