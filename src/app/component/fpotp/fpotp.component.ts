import { Component, ViewChild } from '@angular/core';
import { MaterialModule } from "../../material.module";
import { ReactiveFormsModule } from "@angular/forms";
import { Router, RouterLink } from "@angular/router";
import { ToastrService } from "ngx-toastr";
import { UserService } from "../../_service/user/user.service";
import { otp } from "../../_model/user.model";

import { NgIf } from "@angular/common";
import {NgOtpInputComponent} from "ng-otp-input";

@Component({
  selector: 'app-fpotp',
  standalone: true,
  imports: [MaterialModule, ReactiveFormsModule, RouterLink, NgOtpInputComponent, NgIf],
  templateUrl: './fpotp.component.html',
  styleUrl: './fpotp.component.scss'
})
export class FpotpComponent {
  _response: any;
  isSubmitting: boolean = false;
  otp: string = ''; // Default empty OTP

  @ViewChild('ngOtpInput', { static: false }) ngOtpInput: NgOtpInputComponent | undefined;

  config = {
    allowNumbersOnly: true,
    length: 6,
    isPasswordInput: false,
    disableAutoFocus: false,
    placeholder: '',
    inputStyles: {
      'width': '50px',
      'height': '50px'
    }
  };

  constructor(
    private toaster: ToastrService,
    private router: Router,
    private service: UserService
  ) {}

  onOtpChange(otp: string) {
    this.otp = otp;
  }

  get submitLabel(): string {
    return this.otp.length === 6 ? (this.isSubmitting ? 'Verifying...' : 'Submit OTP') : 'Submit OTP';
  }

  proceedchange() {
    if (this.isSubmitting || this.otp.length !== 6) return;

    const email = localStorage.getItem('FEmail');

    if (!email) {
      this.toaster.error('email error, please try again.', 'Error');
      return;
    }

    this.isSubmitting = true;

    const otpPayload: otp = {
      otp: Number(this.otp), // Convert OTP to number
      email: email
    };

    this.service.VerifyOtp(otpPayload).subscribe({
      next: (response) => {
        this._response = response;
        if (this._response.statusCode === 200) {
          this.toaster.success(`OTP Verified successfully: ${this._response.message}`, "Success");
          this.router.navigateByUrl('/fnewpassword');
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
