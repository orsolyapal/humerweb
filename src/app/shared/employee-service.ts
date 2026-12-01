import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  http = inject(HttpClient);
  url = 'http://localhost:8080/employees';


  findAll() {    
    return this.http.get(this.url);
  }
}
