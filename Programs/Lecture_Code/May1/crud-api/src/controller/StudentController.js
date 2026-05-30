import {pool} from "../config/Dbconfig.js"

export const getAll = async (request, response) =>{
    
    try{
    //    const result = await pool.query("select * from student");
    //    const [QueryResult] = result;

        const [rows] = await pool.query("select * from student");
        response.status(200).json(rows)

    }catch(error){
        response.status(500).json({message:"Somthing went wrong"})
    }
}

export const getById = async (request, response) =>{
    try{
        const id = request.params.id;
        // const [data] = await pool.query(`select * from student where id=${id}`); //attack sql injuction
        const [data] = await pool.query(`select * from student where id=?`, id);    //it prevent attack of sql injuction
        if(data.length === 0){
            return response.status(404).json({message:"Student not Found"});
        }
        return response.status(200).json(data[0]);

    }catch(error){
        response.status(500).json({message:"Something went wrong"})
    }
}

export const save = async (request, response) =>{
    try{
        const {name, phone, city, marks} = request.body;

        const floatmarks = parseFloat(marks);

        const [result] =await pool.query("Insert into student(name, phone, city, marks) values(?,?,?,?)",[name, phone, city, floatmarks]);
        response.status(201).json({InsertedId: result.insertId});
        // response.status(201).json(result);

    }catch(error){
        response.status(500).json({message:"Somthing went wrong"});
    }
}

export const deleteById = async (request, response) =>{
    try{
        const id = request.params.id;
        const [result] = await pool.query("delete from student where id=?", [id]);
        response.status(200).json({message:'student data deleted'})

    }catch(error){
         response.status(500).json({message:"Somthing went wrong"});
    }
}

export const updateById = async (request, response) =>{
    try{
        const id = request.params.id;
        const {name, phone, city, marks} = request.body;
        const [result] = await pool.query("update student set name=?, phone=?, city=?, marks=? where id=?",[name, phone, city, marks, id]);
        response.status(200).json({message:'student data updated'})
    }catch(error){
        response.status(500).json({message:"Somthing went wrong"});
    }
}