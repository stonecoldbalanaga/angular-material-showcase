
import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';

@Component({
 standalone:true,
 selector:'app-root',
 imports:[RouterOutlet, RouterLink, MatToolbarModule, MatButtonModule],
 template:`
 <mat-toolbar>
   <span>Angular Material Showcase</span>
   <a mat-button routerLink="/">Dashboard</a>
   <a mat-button routerLink="/forms">Forms</a>
   <a mat-button routerLink="/table">Table</a>
 </mat-toolbar>
 <div style="padding:20px">
   <router-outlet></router-outlet>
 </div>`
})
export class AppComponent {}
