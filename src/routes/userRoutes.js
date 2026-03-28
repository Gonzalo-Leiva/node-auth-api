const e  = require("express")
const r =e.Router()
const authMid = require("../middlewares/authMid")
const prisma = require('../database/db');



r.get("/profile",authMid,async(req,res)=>{
    const User = await prisma.user.findUnique({
        where:{id: req.user.userId},
        select:{
            id: true,
            name: true
        }
    }) 

    res.json(User)
})

module.exports = r


