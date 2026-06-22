import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import {getExpensesList} from "../../_model/activity.model";
import { ToastrService } from "ngx-toastr";
import { OtherReportsService } from "../../_service/other-reports/other-reports.service";
import {isObject} from "chart.js/helpers";
import {MatCard, MatCardContent, MatCardHeader} from "@angular/material/card";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";

@Component({
  selector: 'app-other-reports',
  standalone: true,
  imports: [
    CommonModule,
    MatCard,
    MatCardContent,
    MatCardHeader,
    ReactiveFormsModule,
    FormsModule,
  ],
  templateUrl: './other-reports2.component.html',
  styleUrls: ['./other-reports2.component.scss']
})
export class OtherReports2Component implements OnInit {
  originalData: { [key: string]: any } = {};
  _response: any;
  selectedYear: any;
  totalAmount: number = 0;
  years: number[] = [];

  constructor(
    private OtherReportsService: OtherReportsService,
    private toaster: ToastrService,
  ) {}

  ngOnInit(): void {
    console.log("other report init ...");
    this.populateYears();
    this.selectedYear = Math.max(...this.years);
    this.loadReports();
  }

  // Dynamically populate the years array
  populateYears(): void {
    const currentYear = new Date().getFullYear();
    const startYear = currentYear - 2; // range
    this.years = []; // Reset the array
    for (let year = startYear; year <= currentYear; year++) {
      this.years.push(year);
    }
  }

  // Method to calculate the total
  calculateTotal(): void {
    this.totalAmount = Object.keys(this.originalData)
      .map((key) => this.isObject(this.originalData[key]) ? this.originalData[key].Amount || 0 : 0)
      .reduce((acc, amount) => acc + amount, 0); // Sum all Amounts
  }

  objectKeys(obj: { [key: string]: any }): string[] {
    return Object.keys(obj);
  }

  loadReports(): void {
    const token = localStorage.getItem('token');
    const userIdString = localStorage.getItem('userId');

    if (!token || !userIdString) {
      this.toaster.error('Authentication error, please log in again.', 'Error');
      return;
    }

    const userId = Number(userIdString);

    const requestPayload: getExpensesList = {
      userId,
      startDate: `${this.selectedYear}-01-01`, // Example start date
      endDate: `${this.selectedYear}-12-31`    // Example end date
    };

    this.OtherReportsService.getExpensesList(requestPayload, token).subscribe({
      next: (response) => {
        this._response = response; // Retain the raw response
        this.originalData = response; // Bind to the table
        this.calculateTotal();

        console.log(this.originalData);

        // Iterate over keys and log key-value pairs
        Object.keys(this.originalData).forEach((key) => {
          console.log(key, this.originalData[key]); // Logs each key and its corresponding value
        });
      },

      error: (error) => {
        console.error("Error loading activities:", error);
        if (error.status === 404) {
          this.toaster.warning("No activities found for this user.", "Info");
          this.originalData = {}; // Clear table on no data
        } else {
          this.toaster.error("An error occurred while fetching data", "Error");
        }
      }
    });
  }

  protected readonly isObject = isObject;
}
