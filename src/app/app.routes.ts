import {Routes} from '@angular/router';
import {HomeComponent} from "./component/home/home.component";
import {RegisterComponent} from "./component/register/register.component";
import {LoginComponent} from "./component/login/login.component";
import {UpdatepasswordComponent} from "./component/updatepassword/updatepassword.component";
import {ForgetpasswordComponent} from "./component/forgetpassword/forgetpassword.component";
import {UserprofileComponent} from "./component/userprofile/userprofile.component";
import {FpotpComponent} from "./component/fpotp/fpotp.component";
import {FnewpasswordComponent} from "./component/fnewpassword/fnewpassword.component";
import {TermsAndConditionsComponent} from "./component/terms-and-conditions/terms-and-conditions.component";
import {ConfirmOtpComponent} from "./component/confrirmotp/confirmotp.component";
import {AccountCreationSuccessComponent} from "./component/account-creation-success/account-creation-success.component";
import {DashboardComponent} from "./component/dashboard/dashboard.component";
import {FinanceComponent} from "./component/finance/finance.component";
import {authGuard} from "./_guard/auth.guard";
import {CreateActivityComponent} from "./component/create-activity/create-activity.component";

import {AppmenuComponent} from "./component/appmenu/appmenu.component";
import {TaxViewComponent} from "./component/tax-view/tax-view.component";
import {UserListComponent} from "./component/user-list/user-list.component";
import {UpdateTaxComponent} from "./popup/update-tax/update-tax.component";
import {ReportComponent} from "./component/report/report.component";
import {OtherReportsComponent} from "./component/other-reports/other-reports.component";
import {OtherReports2Component} from "./component/other-reports2/other-reports2.component";

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: '/home',
  },
  {path: 'register', component: RegisterComponent},
  {path: 'login', component: LoginComponent},
  {path: 'forgotpassword', component: ForgetpasswordComponent},
  {path: 'fotp', component: FpotpComponent},
  {path: 'fnewpassword', component: FnewpasswordComponent},
  {path: 'terms', component: TermsAndConditionsComponent},
  {path: 'confirmation', component: ConfirmOtpComponent},
  {path: 'accountcreationsuccess', component: AccountCreationSuccessComponent},


  {
    path: '',
    component: AppmenuComponent,
    children: [
      {
        path: 'home',
        component: HomeComponent,
      },
      {
        path: 'other-reports',
        component: OtherReportsComponent,
      },
      {
        path: 'other-reports2',
        component: OtherReports2Component,
      },
      {
        path: 'updatepassword',
        component: UpdatepasswordComponent,
      },
      {
        path: 'profile',
        component: UserprofileComponent,
      },

      {
        path: 'createActivity',
        component: CreateActivityComponent
      }, {
        path: 'dashboard',
        component: DashboardComponent,
      },
      {
        path: 'finance',
        component: FinanceComponent,
      },
      {
        path: 'reports',
        component: ReportComponent,
      },
      {
        path: 'tax',
        component: TaxViewComponent,
      }, {
        path: 'user-list',
        component: UserListComponent,
      },
      {
        path: 'update-tax',
        component: UpdateTaxComponent,
      }
    ],
    canActivate: [authGuard]
  },

];
