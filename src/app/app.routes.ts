
import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard.component';
import { FormsComponent } from './pages/forms.component';
import { TableComponent } from './pages/table.component';

export const routes: Routes = [
 {path:'', component:DashboardComponent},
 {path:'forms', component:FormsComponent},
 {path:'table', component:TableComponent}
];
