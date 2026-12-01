import { body, validationResult } from "express-validator";

const validate = (req, res , next)=>{

   const error = validationResult(req);

    if (error.isEmpty()) {
      return next();
    }
    
    res.status(400).json({
      error: error.array(),
    });

}

export const registerValidation =[
    body("username").isString().withMessage("username should be string"),
    body("email").isEmail().withMessage("Enter a valid email"),
    body("password").isLength({min:6, max:10 }).withMessage("password must be of 6 character"),
    validate
    
]

