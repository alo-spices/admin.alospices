import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormArray } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { UpdateStockReceive } from 'src/app/Models/StockReceive';
import { CommomPopupService } from 'src/app/Services/commom-popup.service';
import { RawMaterialService } from 'src/app/Services/raw-material.service';
import { StockReceiveService } from 'src/app/Services/stock-receive.service';
import { SupplierService } from 'src/app/Services/supplier.service';
import { WarehouseService } from 'src/app/Services/warehouse.service';

@Component({
  selector: 'app-stock-recive-update',
  templateUrl: './stock-recive-update.component.html',
  styleUrls: ['./stock-recive-update.component.css']
})
export class StockReciveUpdateComponent  implements OnInit{
 stockReceiveForm!: FormGroup;

  stockReceiveId: string = '';

  supplierList: any[] = [];
  warehouseList: any[] = [];
  rawMaterialList: any[] = [];

  isLoading = false;
  isSubmitting = false;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private stockReceiveService: StockReceiveService,
    private supplierService: SupplierService,
    private warehouseService: WarehouseService,
    private rawMaterialService: RawMaterialService,
      private popup: CommomPopupService

  ) { }

  ngOnInit(): void {

    this.stockReceiveId = this.route.snapshot.paramMap.get('id') || '';

    this.initializeForm();

    this.loadDropdowns();

  }

  // =====================================
  // INITIALIZE FORM
  // =====================================

  initializeForm(): void {

    this.stockReceiveForm = this.fb.group({

      supplier: ['', Validators.required],

      warehouse: ['', Validators.required],

      invoiceNo: ['', Validators.required],

      invoiceDate: ['', Validators.required],

      remarks: [''],

      items: this.fb.array([])

    });

  }

  // =====================================
  // ITEMS FORM ARRAY
  // =====================================

  get items(): FormArray {

    return this.stockReceiveForm.get('items') as FormArray;

  }

  createItem(item: any = {}): FormGroup {

    return this.fb.group({

      rawMaterial: [item.rawMaterial?._id || item.rawMaterial || '', Validators.required],

      batchNo: [item.batchNo || '', Validators.required],

      noOfBags: [item.noOfBags || 1, [Validators.required, Validators.min(1)]],

      bagWeightKg: [item.bagWeightKg || 0, [Validators.required, Validators.min(0)]],

      rate: [item.rate || 0, [Validators.required, Validators.min(0)]]

    });

  }

  addItem(): void {

    this.items.push(this.createItem());

  }

  removeItem(index: number): void {

    if (this.items.length > 1) {

      this.items.removeAt(index);

    }

  }

  // =====================================
  // LOAD DROPDOWNS
  // =====================================

  loadDropdowns(): void {

    this.supplierService.getAllSuppliers().subscribe({
      next: (res: any) => {
        this.supplierList = res.data || [];
      },
      error: (err: any) => console.error(err)
    });

    this.warehouseService.getAllWarehouses().subscribe({
      next: (res: any) => {
        this.warehouseList = res.data || [];
      },
      error: (err: any) => console.error(err)
    });

    this.rawMaterialService.getAllRawMaterials().subscribe({
      next: (res: any) => {
        this.rawMaterialList = res.data || [];
      },
      error: (err: any) => console.error(err)
    });

    this.getStockReceiveDetails();

  }

  // =====================================
  // GET STOCK RECEIVE DETAILS
  // =====================================

  getStockReceiveDetails(): void {

    this.isLoading = true;

    this.stockReceiveService.getStockReceiveById(this.stockReceiveId)
      .subscribe({

        next: (res: any) => {

          if (res.success && res.data) {

            const data = res.data;

            this.stockReceiveForm.patchValue({

              supplier: data.supplier?._id || data.supplier,

              warehouse: data.warehouse?._id || data.warehouse,

              invoiceNo: data.invoiceNo,

              invoiceDate: data.invoiceDate
                ? new Date(data.invoiceDate).toISOString().split('T')[0]
                : '',

              remarks: data.remarks

            });

            // Clear existing items

            this.items.clear();

            // Patch existing items

            if (data.items && data.items.length > 0) {

              data.items.forEach((item: any) => {

                this.items.push(this.createItem(item));

              });

            } else {

              this.addItem();

            }

          }

          this.isLoading = false;

        },

        error: (err: any) => {

          console.error('Error fetching Stock Receive:', err);

          this.isLoading = false;

        }

      });

  }

  // =====================================
  // UPDATE STOCK RECEIVE
  // =====================================

 updateStockReceive(): void {

  // FORM VALIDATION

  if (this.stockReceiveForm.invalid) {

    this.stockReceiveForm.markAllAsTouched();

    this.popup.validation(
      'Please fill all required fields.'
    );

    return;
  }

  if (this.isSubmitting) {
    return;
  }

  this.isSubmitting = true;

  const formValue = this.stockReceiveForm.value;

  const payload = {

    supplier: formValue.supplier,

    warehouse: formValue.warehouse,

    invoiceNo: formValue.invoiceNo,

    invoiceDate: formValue.invoiceDate,

    remarks: formValue.remarks,

    items: formValue.items.map((item: any) => ({

      rawMaterial: item.rawMaterial,

      batchNo: item.batchNo,

      noOfBags: Number(item.noOfBags),

      bagWeightKg: Number(item.bagWeightKg),

      rate: Number(item.rate)

    }))

  };

  this.stockReceiveService.updateStockReceive(
    this.stockReceiveId,
    payload
  ).subscribe({

    // SUCCESS

    next: (res: any) => {

      this.isSubmitting = false;

      if (res.success) {

        this.popup.success(
          res.message || 'Stock Receive Updated Successfully.'
        ).then(() => {

          this.router.navigate([
            '/admin/stockReceive-list'
          ]);

        });

      }

    },

    // ERROR

    error: (err: any) => {

      this.isSubmitting = false;

      console.log(err);

      this.popup.error(
        err.error?.message ||
        'Failed to update Stock Receive.'
      );

    }

  });

}

  // =====================================
  // CANCEL
  // =====================================

  cancel(): void {

    this.router.navigate(['/stock-receive-list']);

  }

}
