import { Request, Response } from "express";

import bcrypt from "bcrypt";

import User from "../models/User";

import {
    generateToken
} from "../utils/jwt";



/**
 * Email / Password Signup
 */
export async function signup(

    req: Request,

    res: Response

) {

    try {


        const {
            name,
            email,
            password
        } = req.body;



        if (!name || !email || !password) {

            return res.status(400).json({

                message:"Name, email and password are required"

            });

        }



        const existingUser =
            await User.findOne({

                where:{
                    email
                }

            });



        if(existingUser){

            return res.status(400).json({

                message:"Email already exists"

            });

        }



        const hashedPassword =
            await bcrypt.hash(

                password,

                10

            );



        const user =
            await User.create({

                name,

                email,

                password:hashedPassword,

                provider:"local"

            });



        const token =
            generateToken(user);



        return res.status(201).json({

            message:"Signup successful",

            token,

            user:{

                id:user.id,

                name:user.name,

                email:user.email,

                role:user.role

            }

        });



    } catch(error) {


        console.error(error);


        return res.status(500).json({

            message:"Signup failed"

        });

    }

}






/**
 * Email / Password Login
 */
export async function login(

    req: Request,

    res: Response

){


    try {


        const {

            email,

            password

        } = req.body;



        const user =
            await User.findOne({

                where:{
                    email
                }

            });



        if(!user){

            return res.status(401).json({

                message:"Invalid email or password"

            });

        }



        if(!user.password){

            return res.status(401).json({

                message:
                "Please login using Google"

            });

        }



        const isMatch =
            await bcrypt.compare(

                password,

                user.password

            );



        if(!isMatch){

            return res.status(401).json({

                message:"Invalid email or password"

            });

        }



        const token =
            generateToken(user);



        return res.json({

            token,

            user:{

                id:user.id,

                name:user.name,

                email:user.email,

                role:user.role

            }

        });



    } catch(error) {


        console.error(error);


        return res.status(500).json({

            message:"Login failed"

        });

    }

}






/**
 * Google OAuth Success
 */
export async function googleCallback(

    req: Request,

    res: Response

){

    try {


        const user:any =
            req.user;



        const token =
            generateToken(user);



        return res.redirect(

            `http://localhost:4200/auth-success?token=${token}`

        );



    } catch(error){


        console.error(error);


        return res.status(500).json({

            message:"Google login failed"

        });


    }

}