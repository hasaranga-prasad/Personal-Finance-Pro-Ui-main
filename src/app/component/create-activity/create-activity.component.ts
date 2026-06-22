import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import {Router, RouterLink} from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ActivityService } from '../../_service/activity/activity.service';
import { MaterialModule } from "../../material.module";
import { categoryList, createActivity, subCategoryList } from "../../_model/activity.model";
import { NgForOf } from "@angular/common";
import {MatTooltip} from "@angular/material/tooltip";

@Component({
  selector: 'app-create-activity',
  templateUrl: './create-activity.component.html',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MaterialModule,
    NgForOf,
    RouterLink,
    MatTooltip,
  ],
  styleUrls: ['./create-activity.component.scss']
})
export class CreateActivityComponent implements OnInit {
  _activityForm: FormGroup;
  categories: { id: number, name: string }[] = [];
  subCategories: { id: number, name: string }[] = [];
  token: string | null = localStorage.getItem('token');
  userId: string | null = localStorage.getItem('userId');
  _response: any;
  maxDate: string = new Date().toISOString().split('T')[0];


  constructor(
    private builder: FormBuilder,
    private service: ActivityService,
    private toaster: ToastrService,
    private router: Router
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
    if (!this.token || !this.userId) {
      this.toaster.error('Authentication error, please log in again.', 'Error');
      this.router.navigate(['/login']);
      return;
    }


  }

  onActivityTypeChange() {

    this.categories = [];
    this.subCategories = [];
    this._activityForm.patchValue({
      category: '',
      subCategory: ''
    });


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
          this.categories = this._response.categoryList.map((category: { id: number, categoryName: string }) => ({
            id: category.id,
            name: category.categoryName,
          }));


        } else {
          this.toaster.error('Categories loading failed.');
        }
      },
      error: (err) => {
        this.toaster.warning('Error loading categories. Please try again.');
      }
    });
  }
  onCategoryChange() {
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
          this.subCategories = this._response.subCategoryList.map((subCategory: { id: number, subCategoryName: string }) => ({
            id: subCategory.id,
            name: subCategory.subCategoryName,
          }));


        } else {
          this.toaster.error('Sub Categories loading failed.');
        }
      },
      error: (err) => {
        this.toaster.warning('Error loading Sub categories. Please try again.');
      }
    });
  }

  proceedActivity() {
    if (this._activityForm.invalid) {
      this.toaster.warning('Please fill all required fields');
      return;
    }

    let _obj: createActivity = {
      activityDate: this._activityForm.value.date,
      amount: this._activityForm.value.amount,
      categoryId: this._activityForm.value.category,
      subCategoryId: this._activityForm.value.subCategory,
      activityTypeId: this._activityForm.value.type,
      userId: this.userId
    };

    this.service.createActivity(_obj, this.token).subscribe({
      next: () => {
        this.toaster.success('Activity created successfully!');
        this.resetForm();
        localStorage.setItem('userStatus', 'true');
        this.router.navigate(['/finance'])
      },
      error: () => {
        this.toaster.error('Failed to create activity');
      }
    });
  }
  resetForm() {
    this._activityForm.reset();
    this.categories = [];
    this.subCategories = [];
  }
}
