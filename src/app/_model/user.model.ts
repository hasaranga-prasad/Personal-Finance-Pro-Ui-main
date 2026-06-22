export interface userRegister {
  name: string,
  email: string,
  password: string


}

export interface userLogin {
  email: string;
  password: string;
}

export interface userList {
  id: number;
  userName: string;
  userRole: string;
  email: string;
}

export interface mataData {
  email: string;
  phoneNumber: string;
  userRole: string;
  token: string;
  refreshToken: string
}

export interface Menu {
  code: string;
  name: string;
  roles: string[];
  subMenus?: Menu[];
  requiresStatus:boolean
}

export interface updatePassword {
  currentPassword: string,
  newPassword: string,
  confirmPassword: string,
}

export interface userVerify {
  email: string;
}

export interface otp {
  email: string;
  otp: number;
}
export interface  regOtp {

  token: number;
}
export interface changePassword {
  email: string;
  password: string
  confirmPassword: string
}



