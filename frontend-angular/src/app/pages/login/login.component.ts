import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';


@Component({

selector:'app-login',

standalone:true,

imports:[
FormsModule
],

templateUrl:'./login.component.html'

})
export class LoginComponent {


email="";

password="";


constructor(
private auth:AuthService
){}


googleLogin(){

this.auth.googleLogin();

}


}