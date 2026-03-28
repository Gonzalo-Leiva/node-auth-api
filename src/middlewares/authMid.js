const jwt = require("jsonwebtoken")


const authMid = (req,res,next)=>{
    try{
        const authHead = req.headers.authorization;

        if (!authHead){
            return res.status(401).json({
                error:"Fallo al autenticar"
            })
        }

        const token = authHead.split(" ")[1]

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded
        next()
    }catch(error){
        return res.status(401).json({
            
            error: "Sesion Invalida"
        })
    }



}

module.exports = authMid