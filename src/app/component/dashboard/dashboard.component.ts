import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import {NgChartsModule} from "ng2-charts";
import {MatButton} from "@angular/material/button";
import { getAllActivities, incomeCategory} from "../../_model/activity.model";
import {ToastrService} from "ngx-toastr";
import {ChartsService} from "../../_service/charts/charts.service";
import {FormsModule} from "@angular/forms";


@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    NgChartsModule,
    MatButton,
    FormsModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})

export class DashboardComponent implements OnInit {

  public chartDataIncomeExpenses: any[] = [];
  public chartLabelsIncomeExpenses: string[] = [];
  public chartOptionsIncomeExpenses = {
    responsive: true,
    maintainAspectRatio: false
  };

  public chartDataExpenses: any[] = [];
  public chartLabelsExpenses: string[] = [];
  public chartOptionsExpenses = {
    responsive: true,
    maintainAspectRatio: false
  };

  public chartDataIncome: any[] = [];
  public chartLabelsIncome: string[] = [];
  public chartOptionsIncome = {
    responsive: true,
    maintainAspectRatio: false
  };

  originalData: incomeCategory[] = [];
  _response: any;
  selectedYear: any;
  years: number[] = []; // Initialize the array

  constructor(
    private chartService: ChartsService,
    private toaster: ToastrService,
  ) {}

  ngOnInit(): void {
    this.populateYears();
    this.selectedYear = Math.max(...this.years);
    this.loadChartData();
  }

  // Dynamically populate the years array
  populateYears(): void {
    const currentYear = new Date().getFullYear();
    const startYear = currentYear - 2; // Adjust the range here if needed
    this.years = []; // Reset the array
    for (let year = startYear; year <= currentYear; year++) {
      this.years.push(year);
    }
    // console.log('Years array:', this.years);
  }


  loadChartData(): void {
    const token = localStorage.getItem('token');
    const userIdString = localStorage.getItem('userId');

    if (!token || !userIdString) {
      this.toaster.error('Authentication error, please log in again.', 'Error');
      return;
    }

    const userId = Number(userIdString);
    const requestPayload: getAllActivities = {
      userId,
      startDate: `${this.selectedYear}-01-01`, // Example start date
      endDate: `${this.selectedYear}-12-31`    // Example end date
    };

    this.chartService.getIncome(requestPayload, token).subscribe({
      next: (response) => {
        this._response = response;
        this.updateIncomeChartData(this._response);
      },
      error: (error) => {
        console.error("Error loading activities:", error);
        if (error.status === 404) {
          this.toaster.warning("No activities found for this user.", "Info");
          this.originalData = [];

        } else {
          this.toaster.error("An error occurred while fetching data", "Error");
        }
      }
    });

    this.chartService.getExpense(requestPayload, token).subscribe({
      next: (response) => {
        this._response = response;
        this.updateExpenseChartData(this._response);
      },
      error: (error) => {
        console.error("Error loading activities:", error);
        if (error.status === 404) {
          this.toaster.warning("No activities found for this user.", "Info");
          this.originalData = [];

        } else {
          this.toaster.error("An error occurred while fetching data", "Error");
        }
      }
    });

    this.chartService.getIncomeAndExpense(requestPayload, token).subscribe({
      next: (response) => {
        this._response = response;
        this.updateIncomeExpensesChartData(this._response);
      },
      error: (error) => {
        console.error("Error loading activities:", error);
        if (error.status === 404) {
          this.toaster.warning("No activities found for this user.", "Info");
          this.originalData = [];

        } else {
          this.toaster.error("An error occurred while fetching data", "Error");
        }
      }
    });

  }

  updateIncomeChartData(data: any[]): void {
    if (data && data.length > 0) {
      this.chartLabelsIncome = data.map((item) => item.category_name);
      this.chartDataIncome = [{
        data: data.map((item) => item.total),
        label: 'Income',
        backgroundColor: ['rgba(99, 255, 132, 1)']
      }];
    } else {
      console.log('No income data to update chart');
      this.toaster.warning('No income data found for this user', 'Warning');
    }
  }

  updateExpenseChartData(data: any[]): void {
    if (data && data.length > 0) {

      this.chartLabelsExpenses = data.map((item) => item.category_name);
      this.chartDataExpenses = [{
        data: data.map((item) => item.total),
        label: 'Expenses',
        backgroundColor: ['rgba(255, 99, 132, 1)']
      }];
    } else {
      console.log('No expense data to update chart');
      this.toaster.warning('No expense data found for this user', 'Warning');
    }
  }

  updateIncomeExpensesChartData(data: any[]): void {
    if (data && data.length > 0) {

      this.chartLabelsIncomeExpenses = data.map((item) => item.activity_type_name);
      this.chartDataIncomeExpenses = [{
        data: data.map((item) => item.total_amount),
        label: 'Income vs Expenses',
        backgroundColor: [
          'rgba(99, 255, 132, 1)', // Green for income
          'rgba(255, 99, 132, 1)'  // Red for expenses
        ]
      }];
    } else {
      console.log('No expense data to update chart');
      this.toaster.warning('No expense data found for this user', 'Warning');
    }
  }



}
