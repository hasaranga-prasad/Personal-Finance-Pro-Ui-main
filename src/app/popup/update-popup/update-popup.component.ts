import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgForOf } from '@angular/common';
import { ActivityService } from '../../_service/activity/activity.service';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { categoryList, getActivity, subCategoryList, updateActivity } from '../../_model/activity.model';
import { MaterialModule } from '../../material.module';

import {DialogService} from "../../_service/shared/dialog.service";
import {MAT_DIALOG_DATA, MatDialogRef} from "@angular/material/dialog";
import {ConfirmDialogData} from "../confirm-dialog/confirm-dialog.component";
import {MatTooltip} from "@angular/material/tooltip";

@Component({
  selector: 'app-update-popup',
  standalone: true,
  imports: [MaterialModule, ReactiveFormsModule, NgForOf, MatTooltip],
  templateUrl: './update-popup.component.html',
  styleUrl: './update-popup.component.scss',
})
export class UpdatePopupComponent implements OnInit {
  _activityForm: FormGroup;
  categories: { id: number; name: string }[] = [];
  subCategories: { id: number; name: string }[] = [];
  token: string | null = localStorage.getItem('token');
  userId: string | null = localStorage.getItem('userId');
  activityId: string | null = localStorage.getItem('selectedActivityId');
  _response: any;
  isFormLoaded = false;
  constructor(
    private builder: FormBuilder,
    private service: ActivityService,
    private toaster: ToastrService,
    private router: Router,
    private dialogService: DialogService,
    public dialogRef: MatDialogRef<UpdatePopupComponent>,
    @Inject(MAT_DIALOG_DATA) public data: ConfirmDialogData
  ) {
    this._activityForm = this.builder.group({
      date: ['', Validators.required],
      amount: ['', [Validators.required, Validators.min(1)]],
      category: ['', Validators.required],
      subCategory: ['', Validators.required],
      type: ['', Validators.required],
    });
  }
  ngOnInit() {
    if (!this.token || !this.userId || !this.activityId) {
      this.toaster.error('Authentication error, please log in again.', 'Error');
      this.router.navigate(['/login']);
      return;
    }
    this.loadActivity();

  }
  onCancel(): void {
    this.dialogRef.close(false);
  }
  onActivityTypeChange() {

    this._activityForm.patchValue({
      category: '',
      subCategory: ''
    });

    this.categories = [];
    this.subCategories = [];
    this.loadCategories();

  }

  loadCategories() {
    let _obj: categoryList = {
      activityTypeId: Number(this._activityForm.value.type),
    };
    if (isNaN(_obj.activityTypeId)) {
      this.toaster.error('Invalid activity type selected');
      return;
    }
    this.service.getCategoryList(_obj, this.token).subscribe({
      next: (item) => {
        this._response = item;

        if (this._response.statusCode === 200) {
          this.categories = this._response.categoryList.map((category: { id: number; categoryName: string }) => ({
            id: category.id,
            name: category.categoryName,
          }));

        } else {
          this.toaster.error('Categories loading failed.');
        }
      },
      error: (err) => {
        this.toaster.warning('Error loading categories. Please try again.');
      },
    });
  }

  onCategoryChange() {
    const selectedCategoryId = this._activityForm.value.category;
    console.log('Selected Category ID:', selectedCategoryId);
    this.loadSubCategories();
  }

  loadSubCategories() {
    let _obj: subCategoryList = {
      categoryId: Number(this._activityForm.value.category),
    };
    if (isNaN(_obj.categoryId)) {
      this.toaster.error('Invalid Category selected');
      return;
    }
    this.service.getSubCategoryList(_obj, this.token).subscribe({
      next: (item) => {
        this._response = item;

        if (this._response.statusCode === 200) {
          this.subCategories = this._response.subCategoryList.map(
            (subCategory: { id: number; subCategoryName: string }) => ({
              id: subCategory.id,
              name: subCategory.subCategoryName,
            })
          );

        } else {
          this.toaster.error('Sub Categories loading failed.');
        }
      },
      error: (err) => {
        this.toaster.warning('Error loading Sub categories. Please try again.');
      },
    });
  }

  loadActivity(): void {
    const requestData: getActivity = {
      userId: this.userId,
      activityId: this.activityId,
    };

    this.service.getActivity(requestData, this.token).subscribe({
      next: (response) => {
        this._response = response;

        if (this._response.statusCode === 200 && this._response.data) {
          const activity = this._response.data;

          this._activityForm.patchValue({
            date: activity.activityDate,
            amount: activity.amount,
            type: Number(activity.activityType.id),
            category: activity.category.id,
            subCategory: activity.subCategory.id,
          });
          if (!this.isFormLoaded) {
            this.loadCategories();
            this.loadSubCategories();
            this.isFormLoaded = true;
          }

        } else {
          this.toaster.error('Failed to load activity details.');
        }
      },
      error: (err) => {
        this.toaster.warning('Error loading activity details. Please try again.');
        console.error('Error:', err);
      },
    });
  }

  proceedActivity() {
    if (this._activityForm.invalid) {
      this.toaster.warning('Please fill all required fields');
      return;
    }

    let _obj: updateActivity = {
      activityDate: this._activityForm.value.date,
      amount: this._activityForm.value.amount,
      categoryId: this._activityForm.value.category,
      subCategoryId: this._activityForm.value.subCategory,
      activityTypeId: this._activityForm.value.type,
      userId: this.userId,
      activityId: this.activityId,
    };

    this.dialogService
      .confirmDialog({
        header: 'Update Activity',
        message: 'Are you sure you want to update this activity?',
        confirmText: 'Update',
        cancelText: 'Cancel'
      })
      .subscribe((confirmed) => {
        if (confirmed) {
          this.service.updateActivity(_obj, this.token).subscribe({
            next: () => {
              this.toaster.success('Activity updated successfully!');
              localStorage.removeItem('selectedActivityId');
              this.onCancel()
              this.router.navigate(['/finance'])
            },
            error: () => {
              this.toaster.error('Failed to update activity');
            }
          });
        } else {
          this.toaster.info('Activity update was cancelled.');
        }
      });
  }
}
