import { pool } from "../config/Dbconfig.js";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export const login = async (request, response) =>{
    try{
       const {phone, password, role} = request.body;
       const tableName = role === "admin" ? "admin" : "student";
       const [result] = await pool.query(
            // `select * from ${tableName} where phone=?`, 
             `select * from student where phone=?`, 
            [phone]
        );

        if(result.length === 0){
            response.status(400).json({message:"Invalid Credentails"});
        }else{

            if(bcrypt.compareSync(password, result[0].password)){
                const token =jwt.sign(
                    {
                        loggedInUserId: result[0].id, 
                        role:role
                    }, 
                    "hello123"
                )
                response.status(200).json({message:'login Successful', token});
            }else{
                response.status(400).json({message:"Invalid Credentails"});
            }
        }
        // response.status(200).json({message:'login demo'});
        
    }catch(error){
        response.status(500).json({message:"Somthing went wrong"});
    }
}