import jwt from 'jsonwebtoken';

export function verifyToken(request, response, next){
    //read the token value from request header : Authorization
    const authHeader= request.get('Authorization') //this get() will return the data of the header of Authorization
    //check if value is existing or not
    if(authHeader){
        //"Bearer eyJhbGciOiJIUzI1NiIs.jdja.andkad" the value for authHeader
        const token = authHeader.split(" ")[1];
        jwt.verify(token, "hello123", (error, payload)=>{
            if(error){
                response.status(401).json({
                    messaage: "Unauthorized Access. Invalid Token",
                
                    }
                );
            }else{
                request.user = payload;
                next()
            }
        });

    }else{
        //when authHeader is not avaliable
        response.status(401).json({messaage: "Unauthorized Access. Invalid Token"});
    }
    

    

    
    //if hreader is not found or value is not existing -> 
    //-> respond with error message that unauthorized access
    //if header is found
    //-> verify/validate the token value
    //-> if token is valid  -> next()
    //-> if token is not valid -> response with error message that invalid
   
}



export function authorize(allowedRoles) {
    return (request, response, next) => {
        // request.user was set in verifyToken
        if (request.user && allowedRoles.includes(request.user.role)) {
            next(); // Role matches, proceed to controller
        } else {
            response.status(403).json({ 
                message: "Forbidden: You do not have permission for this action" 
            });
        }
    };
}
