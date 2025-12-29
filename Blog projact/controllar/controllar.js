import { AuthModel } from "../models/auth_model.js";
import bcrypt from "bcrypt";
import { indexFilePath, signinFilePath, signupFilePath } from "../server.js";

export const signUp = async (req , res) => {
    try {
        const {email , password } = req.body;
        const hashedPassword = await bcrypt.hash(password , 10);
        const user = new  AuthModel({
            email : email ,
            password : hashedPassword
        })
        const result = await user.save()
        res.status(200).json({message : "User registration successfully !" , success : true , result} );
        
    } catch (error) {
        res.status(401).json({message : "User registration failed !" , error : error.message});
    }
}
