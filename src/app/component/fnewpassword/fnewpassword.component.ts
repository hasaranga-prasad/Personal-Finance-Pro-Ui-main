import { Component } from '@angular/core';
import {FormBuilder, FormsModule, ReactiveFormsModule, Validators} from "@angular/forms";
import {MatAnchor, MatButton} from "@angular/material/button";
import {MatCard, MatCardActions, MatCardContent, MatCardHeader} from "@angular/material/card";
import {MatFormField, MatLabel} from "@angular/material/form-field";
import {MatInput} from "@angular/material/input";
import {Router, RouterLink} from "@angular/router";
import {UserService} from "../../_service/user/user.service";
import {ToastrService} from "ngx-toastr";
import {changePassword, updatePassword} from "../../_model/user.model";

@Component({
  selector: 'app-fnewpassword',
  standalone: true,
    imports: [
        FormsModule,
        MatAnchor,
        MatButton,
        MatCard,
        MatCardActions,
        MatCardContent,
        MatCardHeader,
        MatFormField,
        MatInput,
        MatLabel,
        ReactiveFormsModule,
        RouterLink
    ],
  templateUrl: './fnewpassword.component.html',
  styleUrl: './fnewpassword.component.scss'
})
export class FnewpasswordComponent {
  _response: any;
  isSubmitting: boolean = false;

  constructor(private builder: FormBuilder, private service: UserService, private toaster: ToastrService,
              private router: Router) {
  }

  _newPForm = this.builder.group({
    password: ['', [Validators.required, Validators.minLength(8)]],
    confirmPassword:['', Validators.required],
  }, {validator: this.passwordMatchValidator});

  passwordMatchValidator(group: any) {
    return group.get('password')?.value === group.get('confirmPassword')?.value
      ? null
      : {notMatching: true};
  }

  proceedChange() {
    if (this._newPForm.invalid) {
    if (this._newPForm.get('password')?.hasError('required')) {
        this.toaster.warning(' Password is required', 'Validation Error');
        return;
      } else if (this._newPForm.get('password')?.hasError('minlength')) {
        this.toaster.warning('New Password should be at least 8 characters long', 'Validation Error');
        return;
      } else if (this._newPForm.get('confirmPassword')?.hasError('required')) {
        this.toaster.warning('Confirm Password is required', 'Validation Error');
        return;
      } else if (this._newPForm.hasError('notMatching')) {
        this.toaster.error('Passwords do not match', 'Validation Error');
        return;
      }
    }
    const email = localStorage.getItem('FEmail');

    if (!email) {
      this.toaster.error('email error, please try again.', 'Error');
      return;
    }

    this.isSubmitting = true;
    let _obj: changePassword = {
      password: this._newPForm.value.password as string,
      email: email,
      confirmPassword: this._newPForm.value.confirmPassword as string,
    };
    this.service.ChangePassword(_obj).subscribe({
      next: (item) => {
        this._response = item;
        if (this._response.statusCode === 200) {
          this._newPForm.reset();
          this.toaster.success('Password Change Successful');
          localStorage.clear()


          this.router.navigateByUrl('/login');

        } else {
          this.toaster.error('Password Change Failed');

        }
      },
      error: () => {
        this.toaster.error('Server error occurred', 'Error');
      },
      complete: () => {
        this.isSubmitting = false;
      }
    });
  }
}
