class APIError extends Error {
    constructor(message , statusCode){
        super(message);
        this.message = message;
        this.statusCode =statusCode;
    }
}

const asynchandler = (fn) =>(req,res,next) =>{
    Promise.resolve(fn(req , res, next).catch(next));    
}

const globalErrorHandler = (err , req, res, next)=>{
    console.log(err.stack);
    if(err instanceof APIError){
    return res.status(err.statusCode).json({
        status : "Error",
        message : err.message
    })
 }else if(err.name === 'validation error'){
    return res.status(400).json({
        status : 'error',
        message : "Validation error occured"
    })
 }else{
    return res.status(500).json({
        status: 'error',
        message : "An unexcepted error occured"
    })
} 

}

module.exports = {
    globalErrorHandler,asynchandler
}