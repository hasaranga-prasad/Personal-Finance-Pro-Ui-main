import {Component} from '@angular/core';
import {FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';
import {MaterialModule} from '../../material.module';
import {Router, RouterLink} from '@angular/router';
import {userRegister} from '../../_model/user.model';
import {UserService} from '../../_service/user/user.service';
import {ToastrService} from 'ngx-toastr';
import {MatProgressSpinner} from "@angular/material/progress-spinner";
import {NgIf} from "@angular/common";

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, MaterialModule, RouterLink, MatProgressSpinner, NgIf],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss',
})
export class RegisterComponent {
  constructor(private builder: FormBuilder,
              private service: UserService,
              private toaster: ToastrService,
              private router: Router) {
  }

  _response: any;
  isSubmitting: boolean = false;
  _regForm = this.builder.group({
    name: ['', [Validators.required, Validators.minLength(5)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
    confirmPassword: ['', [Validators.required]],
  }, {validator: this.passwordMatchValidator});

  passwordMatchValidator(group: any) {
    return group.get('password')?.value === group.get('confirmPassword')?.value
      ? null
      : {notMatching: true};
  }

  proceedRegister() {
    if (this._regForm.invalid) {
      if (this._regForm.get('name')?.hasError('required')) {
        this.toaster.warning('Name is required', 'Validation Error');
      } else if (this._regForm.get('name')?.hasError('minlength')) {
        this.toaster.warning('Name should be at least 5 characters long', 'Validation Error');
      } else if (this._regForm.get('email')?.hasError('required')) {
        this.toaster.warning('Email is required', 'Validation Error');
      } else if (this._regForm.get('email')?.hasError('email')) {
        this.toaster.warning('Please enter a valid email address', 'Validation Error');
      } else if (this._regForm.get('password')?.hasError('required')) {
        this.toaster.warning('Password is required', 'Validation Error');
      } else if (this._regForm.get('password')?.hasError('minlength')) {
        this.toaster.warning('Password should be at least 8 characters long', 'Validation Error');
      } else if (this._regForm.get('confirmPassword')?.hasError('required')) {
        this.toaster.warning('Confirm password is required', 'Validation Error');
      } else if (this._regForm.hasError('notMatching')) {
        this.toaster.warning('Passwords do not match', 'Validation Error');
      }
      return;
    }

    this.isSubmitting = true;
    let _obj: userRegister = {
      name: this._regForm.value.name as string,
      email: this._regForm.value.email as string,
      password: this._regForm.value.password as string,
    };


    this.service.UserRegistration(_obj).subscribe({
      next: (item) => {
        this._response = item;
        if (this._response.statusCode === 201) {
          this._regForm.reset();
          this.toaster.success('Registration Successful');
          this.router.navigateByUrl('/confirmation');
        } else {
          this.toaster.error('Registration Failed ' + this._response.message, 'Error');
          this.isSubmitting = false;
        }
      },
      error: () => {
        this.toaster.error('Server error occurred', 'Error');
        this.isSubmitting = false;

      },
      complete: () => {
        this.isSubmitting = false;
      }
    });
  }

}
