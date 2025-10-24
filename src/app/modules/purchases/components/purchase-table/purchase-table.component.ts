import { CommonModule } from '@angular/common';
import {
  Component,
  computed,
  inject,
  OnInit,
  signal,
  ViewChild,
} from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import {
  Column,
  purchaseTableColumns,
} from '@modules/purchases/data/column.data';
import { PurchaseService } from '@modules/purchases/service/purchase.service';
import { categories, Purchase } from '@modules/purchases/types/purchase';
import { HandleErrorService } from '@shared/services/handle-error.service';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { Dialog } from 'primeng/dialog';
import { FileUpload } from 'primeng/fileupload';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputNumber } from 'primeng/inputnumber';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { Table, TableModule } from 'primeng/table';
import { TextareaModule } from 'primeng/textarea';
import { ToastModule } from 'primeng/toast';
import { ToolbarModule } from 'primeng/toolbar';

@Component({
  selector: 'app-purchase-table',
  imports: [
    TableModule,
    Dialog,
    SelectModule,
    ToastModule,
    ToolbarModule,
    ConfirmDialog,
    InputTextModule,
    TextareaModule,
    CommonModule,
    FileUpload,
    InputTextModule,
    InputNumber,
    IconFieldModule,
    InputIconModule,
    ButtonModule,
    ReactiveFormsModule,
  ],
  providers: [MessageService, ConfirmationService],
  templateUrl: './purchase-table.component.html',
  styleUrl: './purchase-table.component.css',
})
export class PurchaseTableComponent implements OnInit {
  cols!: Column[];
  totalCols!: number;
  isDialogVisible = signal(false);
  purchase!: Purchase;
  selectedPurchases!: Purchase[] | null;
  purchaseForm!: FormGroup;
  categories = [...categories];

  @ViewChild('dt') dt!: Table;

  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly purchaseService = inject(PurchaseService);
  private readonly confirmationService = inject(ConfirmationService);
  private readonly messageService = inject(MessageService);
  private readonly handleErrorService = inject(HandleErrorService);
  private readonly formBuilder = inject(FormBuilder);

  purchases = this.purchaseService.purchases;
  isPurchaseLoading = this.purchaseService.isPurchaseLoading;
  purchasePagination = this.purchaseService.purchasePagination;

  first = computed(() => this.purchasePagination().startIndex);
  rows = computed(() => this.purchaseService.limit);
  totalRecords = computed(() => this.purchasePagination().totalItems);

  ngOnInit(): void {
    this.loadPurchases();

    this.purchaseForm = this.formBuilder.group({
      id: [null],
      name: ['', Validators.required],
      category: [null, Validators.required],
      description: [''],
      price: [null, Validators.required],
      quantity: [null, Validators.required],
    });
  }

  loadPurchases() {
    const pageParam = parseInt(
      this.route.snapshot.queryParamMap.get('page') || ''
    );
    const page = pageParam > 0 ? pageParam : 1;

    const limitParam = parseInt(
      this.route.snapshot.queryParamMap.get('limit') || ''
    );

    const limit = limitParam > 0 ? limitParam : 5;

    this.purchaseService.setPageAndLimit(page, limit);

    this.cols = purchaseTableColumns;

    // +1 for checkboxes column
    // +1 for action buttons column
    this.totalCols = this.cols.length + 2;
  }

  newPurchase() {
    this.isDialogVisible.set(true);
  }

  pageChange(event: any) {
    const { first, rows } = event;
    // Prime NG paginator is 0-based, so we need to add 1 to get the 1-based page index
    const pageIndex = Math.floor(first / rows) + 1;
    this.purchaseService.setPageAndLimit(pageIndex, rows);

    this.router.navigate([], {
      queryParams: { page: pageIndex, limit: rows },
      queryParamsHandling: 'merge',
    });
  }

  deleteSelectedPurchases() {
    this.confirmationService.confirm({
      message: 'Are you sure you want to delete the selected purchase?',
      header: 'Confirm',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        // this.purchases.set()

        // this.purchases.filter(
        //   (purchase) => !this.selectedPurchases?.includes(purchase)
        // );

        // We send the request if it is sucessfull we make another request to get the data updated
        // but how ?? Simple we just update the page and limit signals to trigger the request again

        // this.purchaseService.purchasePage.set(1);

        this.selectedPurchases = null;

        this.messageService.add({
          severity: 'success',
          summary: 'Successful',
          detail: 'Products Deleted',
          life: 3000,
        });
      },
    });
  }

  saveProduct() {
    console.log(this.purchaseForm.valid);
    if (this.purchaseForm.valid) {
      const purchase = {
        ...this.purchaseForm.value,
      };

      // total: this.purchaseForm.value.price * this.purchaseForm.value.quantity,

      this.purchaseService.savePurchase(purchase).subscribe({
        next: () => {
          this.purchaseService.forceReload();
          this.isDialogVisible.set(false);
          this.purchaseForm.reset();
        },
        error: (error) => {
          this.handleErrorService.handleError<Purchase>(
            'Failed to save the purchase. If the problem persists, please contact support.'
          )(error);
        },
      });
    }
  }

  hideDialog() {
    this.isDialogVisible.set(false);
  }
}
