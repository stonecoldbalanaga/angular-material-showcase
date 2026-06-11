
import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';

@Component({
 standalone:true,
 imports:[MatCardModule],
 template:`
 <h2>Dashboard</h2>
 <p>Demonstrates Material Cards and responsive layout.</p>
 <mat-card><mat-card-title>Revenue KPI</mat-card-title></mat-card>
 `
})
export class DashboardComponent {}
