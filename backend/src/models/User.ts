import {
    DataTypes,
    Model
} from "sequelize";


import {
    sequelize
} from "../config/db";



class User extends Model {


    public id!:number;

    public name!:string;

    public email!:string;

    public password!:string;

    public googleId!:string;

    public provider!:string;

    public role!:string;


}



User.init({

    id:{

        type:DataTypes.INTEGER,

        autoIncrement:true,



        primaryKey:true

    },


    name:{

        type:DataTypes.STRING,

        allowNull:false

    },


    email:{

        type:DataTypes.STRING,

        unique:true,

        allowNull:false

    },


    password:{

        type:DataTypes.STRING,

        allowNull:true

    },


    googleId:{

        type:DataTypes.STRING,

        allowNull:true

    },


    provider:{

        type:DataTypes.STRING,

        defaultValue:"local"

    },


    role:{

        type:DataTypes.STRING,

        defaultValue:"PATIENT"

    }


},{

    sequelize,

    tableName:"users",

    timestamps:true

});


export default User;