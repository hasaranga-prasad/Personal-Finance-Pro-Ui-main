import { Injectable } from '@angular/core';
import {Subject} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class TaxSlabUpdateServiceService {

  private updateSource = new Subject<void>();
  update$ = this.updateSource.asObservable();

  notifyTaxSlabUpdated() {
    this.updateSource.next();
  }
}
