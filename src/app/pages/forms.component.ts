
import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
 standalone:true,
 imports:[ReactiveFormsModule,MatFormFieldModule,MatInputModule],
 template:`
 <h2>Forms Demo</h2>
 <p>Reactive Forms with Angular Material.</p>
 <mat-form-field>
   <mat-label>Name</mat-label>
   <input matInput [formControl]="name">
 </mat-form-field>
 <p>Value: {{name.value}}</p>
 `
})
export class FormsComponent{
 name=new FormControl('');
}
