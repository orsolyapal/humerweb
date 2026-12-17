/*
* File: employee-component.ts
* Author: Pál Orsolya
* Copyright: 2026, Pál Orsolya
* Group: Szoft II-E
* Date: 2026-12-10
* Github: https://github.com/orsolyapal/
* Licenc: MIT
*/

import { Component, inject, signal } from '@angular/core';
import { EmployeeService } from '../shared/employee-service';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import Swal  from 'sweetalert2';

@Component({
  selector: 'app-employee-component',
  imports: [ReactiveFormsModule],
  templateUrl: './employee-component.html',
  styleUrl: './employee-component.css',
})
export class EmployeeComponent {
  
  isModalVisible = false;
  employeeService = inject(EmployeeService);
  employeeList = signal<any[]>([]); // signal típusa <any[]>, kezdőérték: ([]) - üres tömb

  builder = inject(FormBuilder); // bekérő űrlap felépítése
  employeeForm = this.builder.group({ // űrlapelemek megadása: 
    name: [''], // üresre inicializálom a bekérő mezőt
    city: [''],
    salary: [''],
    positionId: ['']
  });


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

  save(){
    this.createEmployee();
  } 

  createEmployee(){
    console.log(this.employeeForm.value);
    this.employeeService.create(this.employeeForm.value).subscribe({
      next: (res:any) => {
        console.log(res);
        Swal.fire({
          title: "Sikeres mentés!",
          icon: "success"
        });        
        this.hideModal();
        this.employeeForm.reset();
        this.getEmployees();
      }, 
      error: (error:any) => {
        console.error(error);
        Swal.fire({
          icon: "error",
          title: "Nem sikerült elmenteni a dolgozót!"
        })
      }
    });    
  }

  showModal(){
    this.isModalVisible=true;
  }

  hideModal(){
    this.isModalVisible=false;    
  }

  editEmployee(employee:any){
    console.log("Szerkesztés..."+employee.id+employee.name);
  }

  updateEmployee(employee:any){
    console.log("Módosítás...");
  }

  startDelete(id: number){
    Swal.fire({
      title: "Biztos benne?",
      text: "Nem visszavonható!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Igen",
      cancelButtonText: "Mégsem"
    }).then((result) => {
      if (result.isConfirmed) {
        this.deleteEmployee(id);        
      }        
    });
  }

  deleteEmployee(id:number){
    this.employeeService.delete(id).subscribe({
      next: (res) => {
        Swal.fire({
          title: "Törölve",
          text: "Dolgozó törlésre került.",
          icon: "success"
        });
        this.getEmployees();
      },
      error: (err) => {
        console.log("A tolgozó törlése sikertelen " + err);
      }
    });
  }
}
