import { Sequelize } from "sequelize";
import dotenv from "dotenv";


dotenv.config();



export const sequelize = new Sequelize({

    database: process.env.DB_NAME,

    username: process.env.DB_USER,

    password: process.env.DB_PASSWORD,

    host: process.env.DB_HOST,

    port: Number(process.env.DB_PORT),

    dialect:"postgres",

    logging:false

});



export async function connectDB(){

    try{

        await sequelize.authenticate();

        console.log(
            "PostgreSQL connected"
        );


        await sequelize.sync();

        console.log(
            "Database synchronized"
        );


    }catch(error){

        console.error(
            "Database connection failed",
            error
        );

        throw error;

    }

}