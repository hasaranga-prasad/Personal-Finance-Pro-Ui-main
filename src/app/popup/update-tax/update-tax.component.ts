import {Component, Inject, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {AdminService} from '../../_service/admin/admin.service';
import {ToastrService} from 'ngx-toastr';
import {Router} from '@angular/router';
import {DialogService} from '../../_service/shared/dialog.service';
import {MAT_DIALOG_DATA, MatDialogRef} from '@angular/material/dialog';
import {ConfirmDialogData} from '../confirm-dialog/confirm-dialog.component';
import {getTaxConfiguration, updateTaxConfiguration} from '../../_model/tax.model';
import {MatCard, MatCardActions, MatCardContent, MatCardHeader} from "@angular/material/card";
import {MatFormField, MatLabel} from "@angular/material/form-field";
import {MatInput} from "@angular/material/input";
import {MatButton} from "@angular/material/button";
import {TaxSlabUpdateServiceService} from "../../_service/tax-service/tax-slab-update-service.service";

@Component({
  selector: 'app-update-tax',
  standalone: true,
  templateUrl: './update-tax.component.html',
  imports: [
    FormsModule,
    ReactiveFormsModule,
    MatCard,
    MatCardHeader,
    MatFormField,
    MatInput,
    MatLabel,
    MatCardContent,
    MatButton,
    MatCardActions
  ],
  styleUrls: ['./update-tax.component.scss']
})
export class UpdateTaxComponent implements OnInit {
  _taxForm: FormGroup;
  token: string | null = localStorage.getItem('token');
  taxId: string | null = localStorage.getItem('selectedTaxId');
  _response: any;

  constructor(
    private builder: FormBuilder,
    private service: AdminService,
    private toaster: ToastrService,
    private router: Router,
    private dialogService: DialogService,
    private taxSlabUpdateService: TaxSlabUpdateServiceService,
    public dialogRef: MatDialogRef<UpdateTaxComponent>,
    @Inject(MAT_DIALOG_DATA) public data: ConfirmDialogData
  ) {

    this._taxForm = this.builder.group({
      lowerRange: ['', [Validators.required, Validators.min(1),Validators.max(50000000)]],
      upperRange: ['', [Validators.required, Validators.min(1),Validators.max(50000000)]],
      taxPercentage: ['', [Validators.required, Validators.min(0), Validators.max(100)]],
    });
  }

  ngOnInit(): void {
    if (!this.token || !this.taxId) {
      this.toaster.error('Authentication error, please log in again.', 'Error');
      this.router.navigate(['/login']);
      return;
    }
    this.loadTaxSlab();

  }

  // Method to load the tax slab data using the taxId
  private loadTaxSlab() {
    if (!this.taxId) {
      this.toaster.error('Tax ID not found', 'Error');
      return;
    }

    const requestData: getTaxConfiguration = {
      taxConfigurationId: this.taxId
    };

    this.service.getTaxSlab(requestData, this.token).subscribe({
      next: (response) => {
        this._response = response;
        if (this._response.statusCode === 200 && this._response.data) {
          const taxSlab = this._response.data;
          this._taxForm.patchValue({
            lowerRange: taxSlab.lowerRange,
            upperRange: taxSlab.upperRange,
            taxPercentage: taxSlab.taxPercentage,
          });
        } else {
          this.toaster.warning('Failed to load tax slab data.', 'Warning');
        }
      },
      error: (error) => {
        console.error('Error loading tax slab:', error);
        this.toaster.error('An error occurred while fetching tax slab data.', 'Error');
      }
    });
  }

  onCancel(): void {
    this.dialogRef.close(false);
  }

  proceedTaxSlabUpdate() {
    if (this._taxForm.invalid) {
      this.toaster.warning('Please fill all required fields.');
      return;
    }

    let _obj: updateTaxConfiguration = {
      taxConfigurationId: this.taxId,
      lowerRange: this._taxForm.value.lowerRange,
      upperRange: this._taxForm.value.upperRange,
      taxPercentage: this._taxForm.value.taxPercentage,
    };

    this.dialogService
      .confirmDialog({
        header: 'Update TaxSlab',
        message: 'Are you sure you want to update this taxSlab?',
        confirmText: 'Update',
        cancelText: 'Cancel'
      })
      .subscribe((confirmed) => {
        if (confirmed) {
          this.service.updateTaxConfiguration(_obj, this.token).subscribe({
            next: (item) => {
              this._response = item;
              console.log(this._response.statusCode)
                this.toaster.success('Tax slab updated successfully!');
                localStorage.removeItem('selectedTaxId');
                this.onCancel();
                this.taxSlabUpdateService.notifyTaxSlabUpdated();
                this.router.navigate(['/tax']);

            },
            error: (errorResponse) => {
              if(errorResponse.error.statusCode==400){
                this.toaster.warning(errorResponse.error.message);
              }
            }

          });
        } else {
          this.toaster.info('Tax slab update was cancelled.');
        }
      });
  }
}
