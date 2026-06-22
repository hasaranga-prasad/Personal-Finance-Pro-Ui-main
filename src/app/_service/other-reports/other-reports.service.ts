import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders} from "@angular/common/http";
import {environment} from "../../../environments/environment.development";
import {getExpensesList, getIncomeList} from "../../_model/activity.model";

@Injectable({
  providedIn: 'root'
})
export class OtherReportsService {

  constructor(private http: HttpClient) {}
  baseUrl = environment.apiUrl;

  getIncomeList (_data:getIncomeList,token: string) {
    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });
    return this.http.post(this.baseUrl + 'user/income-list',_data ,{ headers });
  }

  getExpensesList (_data:getExpensesList,token: string) {
    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });
    return this.http.post(this.baseUrl + 'user/expense-list',_data ,{ headers });
  }

}
