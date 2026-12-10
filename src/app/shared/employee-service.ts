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
}
