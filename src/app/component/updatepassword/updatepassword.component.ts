import {Component} from '@angular/core';
import {MaterialModule} from "../../material.module";
import {FormBuilder, ReactiveFormsModule, Validators} from "@angular/forms";
import {Router, RouterLink} from "@angular/router";
import {UserService} from "../../_service/user/user.service";
import {ToastrService} from 'ngx-toastr';
import {updatePassword} from "../../_model/user.model";

@Component({
  selector: 'app-updatepassword',
  standalone: true,
  imports: [MaterialModule, ReactiveFormsModule, RouterLink],
  templateUrl: './updatepassword.component.html',
  styleUrl: './updatepassword.component.scss'
})
export class UpdatepasswordComponent {
  _response: any;
  isSubmitting: boolean = false;

  constructor(private builder: FormBuilder, private service: UserService, private toaster: ToastrService,
              private router: Router) {

  }


  _resetForm = this.builder.group({
    currentPassword: ['', Validators.required],
    newPassword: ['', [Validators.required, Validators.minLength(8)]],
    confirmPassword: ['', Validators.required],
  }, {validator: this.passwordMatchValidator});

  passwordMatchValidator(group: any) {
    return group.get('newPassword')?.value === group.get('confirmPassword')?.value
      ? null
      : {notMatching: true};
  }

  proceedChange() {
    if (this._resetForm.invalid) {

      if (this._resetForm.get('currentPassword')?.hasError('required')) {
        this.toaster.warning('Current Password is required', 'Validation Error');
        return;
      } else if (this._resetForm.get('newPassword')?.hasError('required')) {
        this.toaster.warning('New Password is required', 'Validation Error');
        return;
      } else if (this._resetForm.get('newPassword')?.hasError('minlength')) {
        this.toaster.warning('New Password should be at least 8 characters long', 'Validation Error');
        return;
      } else if (this._resetForm.get('confirmPassword')?.hasError('required')) {
        this.toaster.warning('Confirm Password is required', 'Validation Error');
        return;
      } else if (this._resetForm.hasError('notMatching')) {
        this.toaster.error('Passwords do not match', 'Validation Error');
        return;
      }
    }
    this.isSubmitting = true;
    let _obj: updatePassword = {
      currentPassword: this._resetForm.value.currentPassword as string,
      newPassword: this._resetForm.value.newPassword as string,
      confirmPassword: this._resetForm.value.confirmPassword as string,
    };

    const token = localStorage.getItem('token');
    if (!token) {
      this.toaster.error('Authentication error, please log in again.', 'Error');
      return;
    }
    console.log(token);

    this.service.updatePassword(_obj, token).subscribe({
      next: (item) => {
        this._response = item;
        if (this._response.statusCode === 200) {
          this._resetForm.reset();
          this.toaster.success('Password Change Successful');
          this.router.navigateByUrl('/login');
          this.isSubmitting = false;

        } else {
          this.toaster.error(this._response.message);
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

