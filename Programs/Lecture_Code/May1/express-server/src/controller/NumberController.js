export const product=(req,res)=>{
    console.log(req.body);
    const n1 = req.body.n1;
    const n2 = req.body.n2;
    const n3 = n1 * n2;
    res.status(200).json({Product:n3});
}

export const sum = (req, res)=>{
    try{
        const requestdata= req.body;
        const n3 = requestdata.n1 + requestdata.n2;
        res.status(200).json({message:`Sum of ${requestdata.n1} and ${requestdata.n2} is ${n3}`});

    }catch(error){
        res.status(400).json({message:`Error occured: ${error}`})
    }
}

