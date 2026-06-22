import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders} from "@angular/common/http";
import {environment} from "../../../environments/environment.development";
import {getAllActivities} from "../../_model/activity.model";

@Injectable({
  providedIn: 'root'
})
export class ChartsService {

  constructor(private http: HttpClient) {}
  baseUrl = environment.apiUrl;

  getIncome (_data:getAllActivities,token: string) {
    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });
    return this.http.post(this.baseUrl + 'user/income-category-totals',_data ,{ headers });
  }

  getExpense (_data:getAllActivities,token: string) {
    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });
    return this.http.post(this.baseUrl + 'user/expense-category-totals',_data, { headers });
  }

  getIncomeAndExpense (_data:getAllActivities,token: string) {
    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });
    return this.http.post(this.baseUrl + 'user/income-expense-totals',_data, { headers });
  }
}
