import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders} from "@angular/common/http";
import {environment} from "../../../environments/environment.development";
import {
  categoryList,
  createActivity,
  getActivity,
  getAllActivities,
  subCategoryList,
  updateActivity
} from "../../_model/activity.model";


@Injectable({
  providedIn: 'root'
})
export class ActivityService {

  constructor(private http: HttpClient) {}
  baseUrl = environment.apiUrl;


  getAllActivities (_data:getAllActivities,token: string) {
    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });
    return this.http.post(this.baseUrl + 'user/all-activity', _data, { headers });
  }
  getActivity(_data: getActivity, token: string | null) {
    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });
    return this.http.post(this.baseUrl + 'user/get-activity', _data, { headers });
  }

  createActivity(_data:createActivity, token: string | null){
    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });
    return this.http.post(this.baseUrl + 'user/create-activity', _data, { headers });
  }

  getCategoryList(_data: categoryList, token: string | null) {
    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });
    return this.http.post(this.baseUrl + 'user/get-category-list ', _data, {headers});
  }
  getSubCategoryList(_data: subCategoryList, token: string | null){
    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });
    return this.http.post(this.baseUrl + 'user/sub-category-list', _data, { headers });
  }
  deleteActivity(_data:{activityId:string|null}, token: string|null) {
    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });
    return this.http.post(this.baseUrl + 'user/delete-activity', _data, { headers });
  }
  updateActivity(_data:updateActivity, token: string | null){
    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });
    return this.http.put(this.baseUrl + 'user/update-activity', _data, { headers });
  }

}

