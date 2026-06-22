import { Component, OnInit } from '@angular/core';
import { MaterialModule } from "../../material.module";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { ToastrService } from "ngx-toastr";
import { Router, RouterLink } from "@angular/router";
import { UserService } from "../../_service/user/user.service";
import { userVerify } from "../../_model/user.model";

@Component({
  selector: 'app-forgetpassword',
  standalone: true,
  imports: [MaterialModule, ReactiveFormsModule, RouterLink],
  templateUrl: './forgetpassword.component.html',
  styleUrl: './forgetpassword.component.scss'
})
export class ForgetpasswordComponent implements OnInit {

  _response: any;
  isSubmitting: boolean = false;

  constructor(
    private builder: FormBuilder,
    private toaster: ToastrService,
    private router: Router,
    private service: UserService
  ) {}

  ngOnInit(): void {}

  _verifyForm = this.builder.group({
    email: ['', [Validators.required, Validators.minLength(3)]]

  });



  Proceed() {
    if (this._verifyForm.invalid) {
      this.toaster.error("Please enter a valid User email ", "Validation Error");
      return;
    }

    this.isSubmitting = true;
    let _obj: userVerify = {
      email: this._verifyForm.value.email as string
    };

    this.service.ForgetPassword(_obj).subscribe({
      next: (item) => {
        this._response = item;
        if (this._response.statusCode === 200) {
          this.toaster.success(`OTP sent successfully: ${this._response.message}`, "Success");
          localStorage.setItem('FEmail', _obj.email);
          this.router.navigateByUrl('/fotp');
        } else {
          this.toaster.error(`Failed: ${this._response.message}`, "Error");
        }
      },
      error: (err) => {
        this.toaster.error(`An error occurred: ${err.message}`, "Error");
      },
      complete: () => {
        this.isSubmitting = false;
      }
    });
  }
}
