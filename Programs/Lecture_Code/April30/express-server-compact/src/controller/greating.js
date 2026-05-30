export const greet = (req, res)=>{
    try{
        res.status(200).json({message:"sent"});
    }catch(error){
        res.status(400).res({message:`Error occured: ${error}`})
    }
}