import { Component } from '@angular/core';
import { PurchaseTableComponent } from './components/purchase-table/purchase-table.component';

@Component({
  selector: 'app-purchases',
  imports: [PurchaseTableComponent],
  templateUrl: './purchases.component.html',
  styleUrl: './purchases.component.css',
})
export class PurchasesComponent {}
