import { Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Observable } from 'rxjs';
import { ConfirmDialogComponent, ConfirmDialogData } from '../../popup/confirm-dialog/confirm-dialog.component';
import { UpdatePopupComponent } from '../../popup/update-popup/update-popup.component';
import {UpdateTaxComponent} from "../../popup/update-tax/update-tax.component";

@Injectable({
  providedIn: 'root'
})
export class DialogService {

  private dialogRef: any;
  constructor(private dialog: MatDialog) {}
  confirmDialog(data: ConfirmDialogData): Observable<boolean> {
    this.dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '350px',
      data
    });

    return this.dialogRef.afterClosed();
  }
  updateDialog(): Observable<boolean> {
    this.dialogRef = this.dialog.open(UpdatePopupComponent, {
      width: '1000px',
      height: '600px'
    });

    return this.dialogRef.afterClosed();
  }

  updateDialogTax(): Observable<boolean>{
    this.dialogRef = this.dialog.open(UpdateTaxComponent, {
      width: '1000px',
      height:'600px'
    });
    return this.dialogRef.afterClosed();
  }
}
