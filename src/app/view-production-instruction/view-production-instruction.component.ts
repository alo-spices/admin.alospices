import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductionInstructionService } from '../Services/production-instruction.service';

@Component({
  selector: 'app-view-production-instruction',
  templateUrl: './view-production-instruction.component.html',
  styleUrls: ['./view-production-instruction.component.css'],
})
export class ViewProductionInstructionComponent implements OnInit {
  instructionId: string = '';

  instruction: any = null;

  isLoading: boolean = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productionInstructionService: ProductionInstructionService,
  ) {}

  ngOnInit(): void {
    this.instructionId = this.route.snapshot.paramMap.get('id') || '';

    if (this.instructionId) {
      this.getProductionInstructionById(this.instructionId);
    } else {
      this.isLoading = false;
    }
  }

  // ======================================
  // GET PRODUCTION INSTRUCTION BY ID
  // ======================================

  getProductionInstructionById(id: string): void {
    this.isLoading = true;

    this.productionInstructionService
      .getProductionInstructionById(id)
      .subscribe({
        next: (res: any) => {
          console.log('Production Instruction Details:', res);

          if (res?.success && res?.data) {
            this.instruction = res.data;
          } else {
            this.instruction = null;
          }

          this.isLoading = false;
        },

        error: (error: any) => {
          console.log('Get Production Instruction Error:', error);

          this.instruction = null;

          this.isLoading = false;
        },
      });
  }

  // ======================================
  // BACK
  // ======================================

  goBack(): void {
    this.router.navigate(['/admin/production-instructions']);
  }

  // ======================================
  // EDIT
  // ======================================

  editInstruction(): void {
    if (this.instruction?._id && this.instruction.status === 'Pending') {
      this.router.navigate([
        '/admin/update-production-instruction',
        this.instruction._id,
      ]);
    }
  }

  // ======================================
  // FORMAT DATE
  // ======================================

  formatDate(date: any): string {
    if (!date) return '-';

    return new Date(date).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  }

  // ======================================
  // GET STATUS CLASS
  // ======================================

  getStatusClass(status: string): string {
    switch (status) {
      case 'Pending':
        return 'status-pending';

      case 'Accepted':
        return 'status-accepted';

      case 'In Progress':
        return 'status-progress';

      case 'Completed':
        return 'status-completed';

      case 'Rejected':
        return 'status-rejected';

      case 'Cancelled':
        return 'status-cancelled';

      default:
        return 'status-default';
    }
  }
  // ======================================
  // TOTAL TARGET PACKS
  // ======================================

  getTotalTargetPacks(): number {
    return (this.instruction?.items || []).reduce(
      (total: number, item: any) => total + Number(item.targetPacks || 0),
      0,
    );
  }

  // ======================================
  // GET VARIANT IMAGE
  // ======================================

  getVariantImage(item: any): string {
    if (!item?.product?.variants || !item?.variantId) {
      return '';
    }

    const variant = item.product.variants.find(
      (v: any) => String(v._id) === String(item.variantId),
    );

    return variant?.image || '';
  }
}
