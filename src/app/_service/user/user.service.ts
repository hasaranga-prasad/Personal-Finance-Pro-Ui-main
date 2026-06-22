import {
  changePassword,
  mataData,
  otp,
  regOtp,
  updatePassword,
  userLogin,
  userRegister,
  userVerify
} from '../../_model/user.model';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  constructor(private http: HttpClient) {}
  baseUrl = environment.apiUrl;
  UserRegistration(_data: userRegister) {
    return this.http.post(this.baseUrl + 'auth/register', _data,);
  }
  ProceedLogin(_data:userLogin) {
    return this.http.post<mataData>(this.baseUrl + 'auth/authenticate', _data);
  }

  updatePassword(_data: updatePassword, token: string) {
    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });
    return this.http.post(this.baseUrl + 'user/changePassword', _data, { headers });
  }
  ForgetPassword(_data:userVerify) {
    return this.http.post(this.baseUrl + 'auth/verify' , _data)
  }

  VerifyOtp(_data:otp) {
    return this.http.post(this.baseUrl + 'auth/verifyotp' , _data)
  }

ChangePassword(_data:changePassword) {
    return this.http.post(this.baseUrl + 'auth/changePassword' , _data)
  }
  VerifyRegOtp(_data:regOtp) {
    return this.http.post(this.baseUrl + 'auth/activate-account' , _data)
  }

}
