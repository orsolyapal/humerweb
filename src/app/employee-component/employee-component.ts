import { Component, inject, signal } from '@angular/core';
import { EmployeeService } from '../shared/employee-service';

@Component({
  selector: 'app-employee-component',
  imports: [],
  templateUrl: './employee-component.html',
  styleUrl: './employee-component.css',
})
export class EmployeeComponent {
  employeeService = inject(EmployeeService);
  employeeList = signal<any[]>([]); // signal típusa <any[]>, kezdőérték: ([]) - üres tömb
  ngOnInit() {
    this.getEmployees();
  }

  getEmployees() {
    this.employeeService.findAll().subscribe({
      next: (res:any) => { // Handle the response data here
        console.log(res);
        this.employeeList.set(res.data);
      },
      error: (error:any) => {
        console.error('Error fetching employees:', error);
      }
    });
  }
}
