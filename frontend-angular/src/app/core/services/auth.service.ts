import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Router } from '@angular/router';

import { environment } from '../../../environments/environment';



@Injectable({
    providedIn:'root'
})
export class AuthService {


    private api =
    environment.apiUrl;



    constructor(

        private http:HttpClient,

        private router:Router

    ){}



    googleLogin(){

        window.location.href =
        `${this.api}/auth/google`;

    }



    signup(data:any){

        return this.http.post(

            `${this.api}/auth/signup`,

            data

        );

    }



    login(data:any){

        return this.http.post<any>(

            `${this.api}/auth/login`,

            data

        );

    }



    saveToken(token:string){

        localStorage.setItem(
            "token",
            token
        );

    }



    getToken(){

        return localStorage.getItem(
            "token"
        );

    }



    isLoggedIn(){

        return !!this.getToken();

    }



    logout(){

        localStorage.removeItem(
            "token"
        );

        this.router.navigate([
            "/login"
        ]);

    }


}