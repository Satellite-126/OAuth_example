import {
Component,
OnInit
}
from '@angular/core';

import {
ActivatedRoute,
Router
}
from '@angular/router';

import {
AuthService
}
from '../../core/services/auth.service';



@Component({

selector:'app-auth-success',

standalone:true,

template:

`<h2>Logging in...</h2>`

})
export class AuthSuccessComponent implements OnInit{


constructor(

private route:ActivatedRoute,

private auth:AuthService,

private router:Router

){}



ngOnInit(){


const token =
this.route.snapshot.queryParamMap.get(
'token'
);



if(token){

this.auth.saveToken(token);


this.router.navigate([
'/dashboard'
]);


}


}


}