 import dotenv from "dotenv"

 dotenv.config()

function handleError(err, req, res, next){
    
    const response = {
        message: err.message
    }
    if (process.env.NODE_ENVIROMENT==="development") {
      response.stack = err.stack;
    }
    
    res.status(err.status).json(
        response
        // message: err.message,
        // stack : err.stack // use to detect error location - use in development only
    )
}

export default handleError  