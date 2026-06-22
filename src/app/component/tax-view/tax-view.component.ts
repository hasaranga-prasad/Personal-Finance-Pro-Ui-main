import { Component, OnInit, AfterViewInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { AdminService } from '../../_service/admin/admin.service';
import { ToastrService } from 'ngx-toastr';
import { taxSlabs } from '../../_model/tax.model';
import { MaterialModule } from "../../material.module";
import { CurrencyPipe, NgIf } from "@angular/common";
import { RouterLink } from "@angular/router";
import {DialogService} from "../../_service/shared/dialog.service";
import {TaxSlabUpdateServiceService} from "../../_service/tax-service/tax-slab-update-service.service";
@Component({
  selector: 'app-tax-view',
  templateUrl: './tax-view.component.html',
  standalone: true,
  imports: [
    MaterialModule,
    CurrencyPipe,
    RouterLink,
    NgIf
  ],
  styleUrls: ['./tax-view.component.scss']
})
export class TaxViewComponent implements OnInit, AfterViewInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  displayedColumns: string[] = [ 'lowerRange','taxPercentage',"action"];
  dataSource = new MatTableDataSource<taxSlabs>([]);
  originalData: taxSlabs[] = [];
  _response: any;

  constructor(
    private adminService: AdminService,
    private toaster: ToastrService,
    private dialogService: DialogService,
    private taxSlabUpdateService: TaxSlabUpdateServiceService ) {}

  ngOnInit(): void {
    this.loadActivities();
    this.taxSlabUpdateService.update$.subscribe(() => {
      this.loadActivities();
    });
  }

  loadActivities(): void {
    const token = localStorage.getItem('token');
    if (!token) {
      this.toaster.error('Authentication error, please log in again.', 'Error');
      return;
    }

    this.adminService.getAllTaxSlabs(token).subscribe({
      next: (response) => {
        console.log('API Response:', response);
        this._response = response;
        if (this._response.statusCode === 200) {
          this.originalData = this._response.data;
          this.dataSource = new MatTableDataSource(this.originalData);
          this.dataSource.paginator = this.paginator;
          this.dataSource.sort = this.sort;
        } else {
          this.toaster.warning('Failed to load tax slabs.', 'Warning');
        }
      },
      error: (error) => {
        console.error('Error loading tax slabs:', error);
        this.toaster.error('An error occurred while fetching data', 'Error');
      }
    });
  }
  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }
  modifyTax(taxSlabs: taxSlabs): void {
    localStorage.setItem('selectedTaxId', taxSlabs.taxConfigurationId.toString());
    this.dialogService.updateDialogTax()
  }
}
