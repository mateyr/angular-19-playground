import { Injectable } from '@angular/core';
import { MessageService } from 'primeng/api';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class HandleErrorService {
  constructor(private messageService: MessageService) {}

  handleError<T>(message: string, result?: T) {
    return (error: any): Observable<T> => {
      // TODO: send the error to remote logging infrastructure
      console.error(error);

      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: message,
        life: 4000,
      });

      return of(result as T);
    };
  }
}
