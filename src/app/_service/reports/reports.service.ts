import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders} from "@angular/common/http";
import {environment} from "../../../environments/environment.development";
import {reportsModel} from "../../_model/reports.model";

@Injectable({
  providedIn: 'root'
})
export class ReportsService {

  constructor(private http: HttpClient) {}
  baseUrl = environment.apiUrl;

  getAllTaxSlabsForMaineReport(_data: reportsModel, token: string | null) {
    const headers = new HttpHeaders({Authorization: `Bearer ${token}` });
    return this.http.post(this.baseUrl + 'user/generate-report', _data, { headers });
  }
}
