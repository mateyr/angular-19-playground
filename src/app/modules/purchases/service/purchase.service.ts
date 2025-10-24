import { HttpClient } from '@angular/common/http';
import { computed, Injectable, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { environment } from '@environments/environment';
import { Purchase } from '@modules/purchases/types/purchase';
import { HandleErrorService } from '@shared/services/handle-error.service';
import { ApiResponse } from '@shared/types/api-response.type';
import { MessageService } from 'primeng/api';
import { catchError, map, Observable, of, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PurchaseService {
  constructor(
    private http: HttpClient,
    private messageService: MessageService,
    private handleErrorService: HandleErrorService
  ) {}

  private purchasePage = signal<number | null>(null);
  private purchaseLimit = signal<number | null>(null);

  private purchasesResource = rxResource({
    request: () => ({ page: this.purchasePage(), limit: this.purchaseLimit() }),
    loader: (param) => {
      let { page, limit } = param.request;
      // To avoid unnecessary API calls, we check if page and limit are null
      if (!(page && limit)) {
        return of({} as ApiResponse<Purchase>);
      }
      return this.http
        .get<ApiResponse<Purchase>>(
          `${environment.apiUrl}purchases?_page=${page}&_limit=${limit}&_sort=id&_order=desc`
        )
        .pipe(
          catchError(
            this.handleErrorService.handleError<ApiResponse<Purchase>>(
              'Failed to retrieve purchases data. If the problem persists, please contact support.',
              {} as ApiResponse<Purchase>
            )
          )
        );
    },
  });

  purchases = computed(
    () => this.purchasesResource.value()?.data?.items ?? ([] as Purchase[])
  );
  isPurchaseLoading = this.purchasesResource.isLoading;
  purchasePagination = computed(() => {
    const response = this.purchasesResource.value();

    if (!response?.data) {
      return {
        totalItems: 0,
        startIndex: 0,
        totalPages: 0,
      };
    }

    const { totalItems, startIndex, totalPages } = response.data;

    return {
      totalItems,
      startIndex,
      totalPages,
    };
  });

  get limit() {
    return this.purchaseLimit();
  }

  setPageAndLimit(page: number = 1, limit: number = 5) {
    this.purchasePage.set(page);
    this.purchaseLimit.set(limit);
  }

  savePurchase(purchase: Purchase): Observable<Purchase> {
    return this.http
      .post<Purchase>(`${environment.apiUrl}purchases`, purchase)
      .pipe(
        map((response) => {
          this.messageService.add({
            severity: 'success',
            summary: 'Success',
            detail: 'Purchase save',
          });

          return response;
        }),
        catchError((error) => throwError(() => error))
      );
  }

  forceReload() {
    this.purchasesResource.reload();
  }
}

// Common way

// getPurchases(): Observable<Purchase[]> {
//   return this.http
//     .get<Purchase[]>(`${environment.apiUrl}purchases`)
//     .pipe(
//       catchError(
//         this.handleErrorService.handleError<Purchase[]>(
//           'Failed to retrieve product data. If the problem persists, please contact support.',
//           []
//         )
//       )
//     );
// }
