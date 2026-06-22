import {Component, OnInit} from '@angular/core';
import {FormBuilder, ReactiveFormsModule, Validators} from "@angular/forms";
import {MaterialModule} from "../../material.module";
import {Router, RouterLink} from "@angular/router";
import {UserService} from "../../_service/user/user.service";
import {ToastrService} from "ngx-toastr";
import {userLogin} from "../../_model/user.model";
import {MatProgressSpinner} from "@angular/material/progress-spinner";
import {NgIf} from "@angular/common";

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, MaterialModule, RouterLink, MatProgressSpinner, NgIf],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})

export class LoginComponent implements OnInit {
  _response: any;
  loading: boolean = false;

  constructor(
    private builder: FormBuilder,
    private service: UserService,
    private toaster: ToastrService,
    private router: Router
  ) {
  }

  _loginForm = this.builder.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required]
  });

  ngOnInit(): void {
    localStorage.clear();
  }

  proceedLogin() {
    if (this.validateForm()) {
      return;
    }

    this.loading = true;

    let _obj: userLogin = {
      email: this._loginForm.value.email as string,
      password: this._loginForm.value.password as string,
    };

    this.service.ProceedLogin(_obj).subscribe(
      (item) => {
        this._response = item;
        localStorage.setItem('token', this._response.token);
        localStorage.setItem('userEmail', _obj.email);
        localStorage.setItem('UserFullName', this._response.name);
        localStorage.setItem('UserEmail', this._response.email);
        localStorage.setItem('userRole', this._response.userRole);
        localStorage.setItem('userId', this._response.id);
        localStorage.setItem('userStatus', this._response.status ? 'true' : 'false');
        this.toaster.success('Login Successful');

        if (this._response.userRole == 'ADMIN') {
          this.router.navigate(['/tax'])

        } else {
          if (this._response.status) {
            this.router.navigate(['/dashboard'])
          } else {
            this.router.navigate(['/home'])
          }

        }
      },
      (error) => {
        this.toaster.error('Email or Password is incorrect');

      }
    ).add(() => {
      this.loading = false;
    });
  }

  private validateForm(): boolean {
    if (this._loginForm.invalid) {
      if (this._loginForm.controls['email'].hasError('required')) {
        this.toaster.warning('Email is required', 'Validation Error');
      } else if (this._loginForm.controls['email'].hasError('email')) {
        this.toaster.warning('Please enter a valid email address', 'Validation Error');
      } else if (this._loginForm.controls['password'].hasError('required')) {
        this.toaster.warning('Password is required', 'Validation Error');
      }
      return true;
    }
    return false;
  }
}
