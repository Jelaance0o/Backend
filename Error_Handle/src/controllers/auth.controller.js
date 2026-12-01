export async function registerUser(req,res, next) {
    // try {
    //     throw new Error("User already exist with same email")
        
    // } catch (err) {
    //     err.status = 409
    //     next(err) 
    // }

    res.status(201).json({
        message: "SuckcesPhull register"
    })

}