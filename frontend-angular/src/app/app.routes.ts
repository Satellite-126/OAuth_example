import { Routes } from '@angular/router';

import { LoginComponent }
from './pages/login/login.component';

import { AuthSuccessComponent }
from './pages/auth-success/auth-success.component';

import { DashboardComponent }
from './pages/dashboard/dashboard.component';



export const routes: Routes = [

{
    path:'',
    redirectTo:'login',
    pathMatch:'full'
},

{
    path:'login',
    component:LoginComponent
},

{
    path:'auth-success',
    component:AuthSuccessComponent
},

{
    path:'dashboard',
    component:DashboardComponent
}

];