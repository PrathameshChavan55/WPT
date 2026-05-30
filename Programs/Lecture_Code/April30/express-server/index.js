import express from 'express';

const app = express();
app.use(express.json());

app.get("/",(req, res)=>{
    try{
        res.status(200).json({message:"sent"});
    }catch(error){
        res.status(400).res({message:`Error occured: ${error}`})
    }
});

// app.post("/sum",(req, res, next)=>{
//    next(); 
// },(req, res)=>{
//     try{
//         const requestdata= req.body;
//         // const {n1, n2} = requestdata;

//         const n3 = requestdata.n1 + requestdata.n2;
//         res.status(200).json({message:`Sum of ${requestdata.n1} and ${requestdata.n2} is ${n3}`});
    
//         // res.status(200).json({message:"correct"})

//     }catch(error){
//         res.status(400).json({message:`Error occured: ${error}`})
//     }
// });

app.post("/sum",express.json(),(req, res)=>{
    try{
        const requestdata= req.body;
        // const {n1, n2} = requestdata;

        const n3 = requestdata.n1 + requestdata.n2;
        res.status(200).json({message:`Sum of ${requestdata.n1} and ${requestdata.n2} is ${n3}`});
    
        // res.status(200).json({message:"correct"})

    }catch(error){
        res.status(400).json({message:`Error occured: ${error}`})
    }
});

// app.post("/sum",(req, res)=>{                        //app.use(express.json()); in top
//     try{
//         const requestdata= req.body;
//         // const {n1, n2} = requestdata;

//         const n3 = requestdata.n1 + requestdata.n2;
//         res.status(200).json({message:`Sum of ${requestdata.n1} and ${requestdata.n2} is ${n3}`});
    
//         // res.status(200).json({message:"correct"})

//     }catch(error){
//         res.status(400).json({message:`Error occured: ${error}`})
//     }
// });

app.post("/product",(req,res)=>{
    console.log(req.body);
    const n1 = req.body.n1;
    const n2 = req.body.n2;
    const n3 = n1 * n2;
    res.status(200).json({Product:n3});
})

app.listen(2000);