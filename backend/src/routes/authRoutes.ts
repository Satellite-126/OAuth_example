import {
Router
}
from "express";


import passport from "../config/passport";


import {
generateToken
}
from "../utils/jwt";


const router = Router();



router.get(

"/google",

passport.authenticate(

"google",

{

scope:[
"profile",
"email"
]

}

)

);



router.get(

"/google/callback",

passport.authenticate(

"google",

{

session:false

}

),


(req,res)=>{


const token =
generateToken(req.user);



res.redirect(

`http://localhost:4200/auth-success?token=${token}`

);


}

);



export default router;