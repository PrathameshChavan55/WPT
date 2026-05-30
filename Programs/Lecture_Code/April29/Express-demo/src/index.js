// const express  = require('express'); 
import express from 'express';      //import the entire express library and import it


const server = express();

server.get("/", (req, res)=>{
    res.send("welcome to base url");
});
server.get("/login" , (req, res)=>{
    res.send("welcome to login");
});

server.get("/sum", (req, res)=>{
    let a=10;
    let b=20;
    let c=a+b;
    res.send(`Sum of ${a} and ${b} is ${c}`);
});

server.get("/factorial",(req, res)=>{
    let num=10;
    let fact=1;
    for(let i=1; i<=num; i++){
        fact = fact * i;
    }
    res.send(`Factorail of ${num} is ${fact}`);
});

// factorial/3
server.get("/factorial/:num",(req, res)=>{
    // {num : 3}
    try{
        console.log(req.params);
        console.log(req.params.num);

        let num=parseInt(req.params.num);
        if(num<0){
            // res.send("please enter a positive integer")
            res.status(400).json({message:"please enter a positive integer"})
        }else{
            let fact=1;
            for(let i=1; i<=num; i++){
                fact = fact * i;
            }
            // res.send(`Factorail of ${num} is ${fact}`);
            res.status(200).json({factorial: fact});        //always send json object
        }
    }catch(error){
        res.status(500).json({message:"Somthing went wrong"});
    }
    
});

// server.post();
// server.put();
// server.delete();

server.listen(7500);
