import {
Component
}
from '@angular/core';


import {
FormsModule
}
from '@angular/forms';


import {
AuthService
}
from '../../core/services/auth.service';


@Component({

selector:'app-signup',

standalone:true,

imports:[
FormsModule
],

templateUrl:'./signup.component.html'

})


export class SignupComponent{


user={

name:"",
email:"",
password:""

};


constructor(
private auth:AuthService
){}



signup(){

this.auth
.signup(this.user)
.subscribe(
(res:any)=>{

this.auth.saveToken(
res.token
);

}

);

}


}