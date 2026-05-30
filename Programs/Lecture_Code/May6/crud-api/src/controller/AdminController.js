import { pool } from "../config/Dbconfig.js";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

// export const login = async (request, response) =>{
//     try{
//        const {phone, password} = request.body;
//        const [result] = await pool.query(
//             "select * from admin where phone=?", 
//             [phone]
//         );

//         if(result.length === 0){
//             response.status(400).json({message:"Invalid Credentails"});
//         }else{

//             if(bcrypt.compareSync(password, result[0].password)){
//                 const token =jwt.sign({adminId: result[0].id}, "hello123")
//                 response.status(200).json({message:'login Successful', token});
//             }else{
//                 response.status(400).json({message:"Invalid Credentails"});
//             }
//         }
//         // response.status(200).json({message:'login demo'});
        
//     }catch(error){
//         response.status(500).json({message:"Somthing went wrong"});
//     }
// }

export const register = async (request, response) =>{
    try{
        const {name, phone, password} = request.body;
        const encryptedPassword = bcrypt.hashSync(password,10);
        const [result] = await pool.query(
            "INSERT INTO admin (name, phone, password) VALUES (?, ?, ?)",
            [name, phone, encryptedPassword]
        );
        response.status(201).json({InsertedId: result.insertId});
    }catch(error){
        response.status(500).json({message:"Somthing went wrong"});
    }
}