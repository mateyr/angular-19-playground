import { Routes } from '@angular/router';
import { AppLayoutComponent } from './layout/app-layout/app-layout.component';
import { PurchasesComponent } from './modules/purchases/purchases.component';

export const routes: Routes = [
  {
    path: '',
    component: AppLayoutComponent,
    children: [
      {
        path: '',
        redirectTo: '/purchases?page=1&limit=5&_sort=id&_order=desc',
        pathMatch: 'full',
      },
      { path: 'purchases', component: PurchasesComponent },
    ],
  },
  {
    path: '**',
    redirectTo: '',
  },
];
