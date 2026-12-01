import { Component, inject } from '@angular/core';
import { EmployeeService } from '../shared/employee-service';

@Component({
  selector: 'app-employee-component',
  imports: [],
  templateUrl: './employee-component.html',
  styleUrl: './employee-component.css',
})
export class EmployeeComponent {
  employeeService = inject(EmployeeService);

  ngOnInit() {
    this.employeeService.findAll();
  }

  getEmployees() {
    this.employeeService.findAll().subscribe({
      next: (data:any) => { // Handle the response data here
        console.log(data);
      },
      error: (error:any) => {
        console.error('Error fetching employees:', error);
      }
    });
  }
}
