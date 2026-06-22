import {AfterViewInit, Component, OnInit, ViewChild} from '@angular/core';
import {MatPaginator} from "@angular/material/paginator";
import {MatSort} from "@angular/material/sort";
import {
  MatTableDataSource
} from "@angular/material/table";
import {Router, RouterLink} from "@angular/router";
import {ToastrService} from "ngx-toastr";
import {ActivityService} from "../../_service/activity/activity.service";
import {activities, getAllActivities} from "../../_model/activity.model";
import moment from 'moment';
import {MaterialModule} from "../../material.module";
import {CurrencyPipe} from "@angular/common";
import {DialogService} from "../../_service/shared/dialog.service";

@Component({
  selector: 'app-finance',
  templateUrl: './finance.component.html',
  standalone: true,
  imports: [
    MaterialModule,
    CurrencyPipe,
    RouterLink
  ],
  styleUrls: ['./finance.component.scss']
})
export class FinanceComponent implements OnInit, AfterViewInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  displayedColumns: string[] = ["activityDate", "amount", "type", "category", "subCategory", "action"];

  dataSource = new MatTableDataSource<activities>([]);
  originalData: activities[] = [];
  _response: any;
  constructor(
    private activityService: ActivityService,
    private toaster: ToastrService,
    private router: Router,
    private dialogService: DialogService
  ) {}

  ngOnInit(): void {
    this.loadActivities();
  }
  loadActivities(): void {
    const token = localStorage.getItem('token');
    const userIdString = localStorage.getItem('userId');

    if (!token || !userIdString) {
      this.toaster.error('Authentication error, please log in again.', 'Error');
      this.router.navigate(['/login']);
      return;
    }

    const userId = Number(userIdString);
    const requestPayload: getAllActivities = {
      userId,
      startDate: '2025-01-01', // Example start date
      endDate: '2025-12-31'    // Example end date
    };

    console.log("Sending request payload:", requestPayload);
    this.activityService.getAllActivities(requestPayload, token).subscribe({
      next: (response) => {

        this._response = response;

        if (this._response.statusCode === 200) {
          this.originalData = this._response.data;
          this.dataSource = new MatTableDataSource(this.originalData);
          this.dataSource.paginator = this.paginator;
          this.dataSource.sort = this.sort;
        }
      },
      error: (error) => {
        console.error("Error loading activities:", error);
        if (error.status === 404) {
          this.toaster.warning("No activities found for this user.", "Info");
          this.originalData = [];
          this.dataSource = new MatTableDataSource(this.originalData);
          localStorage.setItem('userStatus','false')
          this.router.navigate(['home']);
        } else {
          this.toaster.error("An error occurred while fetching data", "Error");
        }
      }
    });
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }
  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  applyDateFilter(filterType: string) {
    const today = moment().startOf('day');
    let filteredData: activities[] = [];

    switch (filterType) {
      case 'today':
        filteredData = this.originalData.filter(activity =>
          moment(activity.activityDate).isSame(today, 'day')
        );
        break;
      case 'yesterday':
        const yesterday = moment().subtract(1, 'days').startOf('day');
        filteredData = this.originalData.filter(activity =>
          moment(activity.activityDate).isSame(yesterday, 'day')
        );
        break;
      case 'thisWeek':
        filteredData = this.originalData.filter(activity =>
          moment(activity.activityDate).isSame(today, 'week')
        );
        break;
      case 'thisMonth':
        filteredData = this.originalData.filter(activity =>
          moment(activity.activityDate).isSame(today, 'month')
        );
        break;
      case 'thisYear':
        filteredData = this.originalData.filter(activity =>
          moment(activity.activityDate).isSame(today, 'year')
        );
        break;
      default:
        filteredData = [...this.originalData];
        break;
    }
    this.dataSource = new MatTableDataSource(filteredData);
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
    if (this.paginator) {
      this.paginator.firstPage();
    }
  }

  modifyActivity(activity: activities): void {
    localStorage.setItem('selectedActivityId', activity.id.toString());
    this.dialogService.updateDialog()

  }
  deleteActivity(activityId: string): void {
    if (!activityId) {
      this.toaster.error('Invalid activity ID.', 'Error');
      return;
    }

    this.dialogService
      .confirmDialog({
        header: 'Delete Activity',
        message: 'Are you sure you want to delete this activity?',
        confirmText: 'Delete',
        cancelText: 'Cancel'
      })
      .subscribe(result => {
        if (result) {
          console.log('User confirmed delete');

          const token = localStorage.getItem('token');

          if (!token) {
            this.toaster.error('Authentication error, please log in again.', 'Error');
            this.router.navigate(['/login']);
            return;
          }

          const requestData = { activityId };

          this.activityService.deleteActivity(requestData, token).subscribe({
            next: () => {
              this.toaster.success('Activity deleted successfully!', 'Success');
              this.loadActivities();
            },
            error: (err) => {
              console.error('Error deleting activity:', err);
              this.toaster.error('Failed to delete activity.', 'Error');
            }
          });
        } else {
          console.log('User canceled delete');
        }
      });
  }

}
