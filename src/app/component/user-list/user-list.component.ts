import {AfterViewInit, Component, OnInit, ViewChild} from '@angular/core';
import {ToastrService} from "ngx-toastr";
import {AdminService} from "../../_service/admin/admin.service";
import {Router} from "@angular/router";
import {
  MatTableDataSource
} from "@angular/material/table";
import {MatPaginator} from "@angular/material/paginator";
import {MatSort, MatSortHeader} from "@angular/material/sort";
import {userList} from "../../_model/user.model";
import {MaterialModule} from "../../material.module";

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [
    MaterialModule
  ],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.scss'
})
export class UserListComponent implements OnInit, AfterViewInit {

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  displayedColumns: string[] = ["id","userName","userRole","email"];
  dataSource = new MatTableDataSource<userList>([]);
  originalData: userList[] = [];
  _response: any;

  constructor(
    private adminService: AdminService,
    private toaster: ToastrService,
    private router: Router,
  ) {
  }

  ngOnInit(): void {
    this.loadUserList();
  }

  private loadUserList(): void {
    const token = localStorage.getItem('token');
    const userIdString = localStorage.getItem('userId');

    if (!token || !userIdString) {
      this.toaster.error('Authentication error, please log in again.', 'Error');
      this.router.navigate(['/login']);
      return;
    }
    this.adminService.getAllUserList(token).subscribe({
      next: (response) => {

        this._response = response;

        if (this._response.statusCode === 200) {
          this.originalData = this._response.data;

          console.log(this.originalData);

          this.dataSource = new MatTableDataSource(this.originalData);
          this.dataSource.paginator = this.paginator;
          this.dataSource.sort = this.sort;
        }
      },
      error: (error) => {
        console.error("Error loading userList:", error);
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
}


