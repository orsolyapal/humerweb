import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  http = inject(HttpClient);
  url = 'http://127.0.0.1:8000/api/employees';


  findAll() {    
    return this.http.get(this.url);
  }

  create(employee:any) {
    return this.http.post(this.url, employee);
  }

  findById(id:number){
    return this.http.get(this.url+ "/" + id);
  }

  update(employee:any, id: number){
    return this.http.put(this.url+ "/" + id, employee);
  }

  delete(id:number){
    return this.http.delete(this.url+ "/" + id);
  }
}
