import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders} from "@angular/common/http";
import {environment} from "../../../environments/environment.development";
import {getTaxConfiguration, updateTaxConfiguration} from "../../_model/tax.model";

@Injectable({
  providedIn: 'root'
})
export class AdminService {

  constructor(private http: HttpClient) {}
  baseUrl = environment.apiUrl;
  getAllTaxSlabs (token: string) {
    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });
    return this.http.get(this.baseUrl + 'admin/tax-slabs', { headers });
  }

  updateTaxConfiguration(_data:updateTaxConfiguration, token: string | null){
    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });
    return this.http.put(this.baseUrl + 'admin/update-tax-slab', _data, { headers });
  }

  getTaxSlab(_data:getTaxConfiguration, token: string | null){
    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });
    return this.http.post(this.baseUrl + 'admin/get-tax-slab', _data, { headers });
  }

  getAllUserList(token: string){
    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });
    return this.http.get(this.baseUrl + 'admin/user-list', { headers });
  }

}
