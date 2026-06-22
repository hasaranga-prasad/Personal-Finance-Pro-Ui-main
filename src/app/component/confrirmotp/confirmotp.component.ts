import {Component, ViewChild} from '@angular/core';
import {NgForOf} from "@angular/common";
import {NgOtpInputComponent} from "ng-otp-input";
import {Router, RouterLink} from "@angular/router";
import {ToastrService} from "ngx-toastr";
import {UserService} from "../../_service/user/user.service";
import {regOtp} from "../../_model/user.model";
@Component({
  selector: 'app-confrirmotp',
  standalone: true,
  imports: [
    NgForOf,
    NgOtpInputComponent,
    RouterLink
  ],
  templateUrl: './confirmotp.component.html',
  styleUrl: './confirmotp.component.scss'
})

export class ConfirmOtpComponent {
  _response: any;
  isSubmitting: boolean = false;
  otp: string = '';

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
    return this.isSubmitting ? 'Verifying...' : 'Submit OTP';
  }

  proceedchange() {
    if (this.isSubmitting || this.otp.length !== 6) return;

    this.isSubmitting = true;
    const otpPayload: regOtp = { token: Number(this.otp) };

    this.service.VerifyRegOtp(otpPayload).subscribe({
      next: (response) => {
        this._response = response;
        if (this._response.statusCode === 200) {
          this.toaster.success(`OTP Verified successfully: ${this._response.message}`, "Success");
          this.router.navigateByUrl('/accountcreationsuccess');
        } else {
          this.toaster.error(`Failed: ${this._response.message}`, "Error");
        }
      },
      error: (err) => {
        console.error("OTP Verification Error:", err);
        this.toaster.error(`An error occurred: ${err.message}`, "Error");
        this.otp = ''; //
      },
      complete: () => {
        this.isSubmitting = false;
      }
    });
  }
}


