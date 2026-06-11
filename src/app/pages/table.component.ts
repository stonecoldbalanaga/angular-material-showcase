
import { Component } from '@angular/core';
import { MatTableModule } from '@angular/material/table';

@Component({
 standalone:true,
 imports:[MatTableModule],
 template:`
 <h2>Table Demo</h2>
 <p>Material Table example.</p>
 <table mat-table [dataSource]="data">
 <ng-container matColumnDef="name">
   <th mat-header-cell *matHeaderCellDef>Name</th>
   <td mat-cell *matCellDef="let e">{{e.name}}</td>
 </ng-container>
 <tr mat-header-row *matHeaderRowDef="cols"></tr>
 <tr mat-row *matRowDef="let row; columns: cols;"></tr>
 </table>`
})
export class TableComponent{
 cols=['name'];
 data=[{name:'Angular'},{name:'Material'}];
}
