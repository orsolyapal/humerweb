
/*
* File: app.routes.ts
* Author: Pál Orsolya
* Copyright: 2026, Pál Orsolya
* Group: Szoft II-E
* Date: 2026-12-10
* Github: https://github.com/orsolyapal/
* Licenc: MIT
*/
import { Routes } from '@angular/router';
import { HomeComponent } from './home-component/home-component';
import { EmployeeComponent } from './employee-component/employee-component';
import { AboutComponent } from './about-component/about-component';

export const routes: Routes = [
    {path: '', component: HomeComponent},
    {path: 'home', component: HomeComponent},
    {path: 'employee', component: EmployeeComponent},
    {path: 'about', component: AboutComponent}
];
