import express from "express";

import cors from "cors";

import passport from "./config/passport";

import authRoutes from "./routes/authRoutes";


const app = express();



app.use(

cors({

origin:"http://localhost:4200",

credentials:true

})

);



app.use(express.json());



app.use(passport.initialize());



app.use(

"/auth",

authRoutes

);



app.get("/",(req,res)=>{

res.send(
"Healthcare API running"
);

});



export default app;