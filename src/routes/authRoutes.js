const e  = require("express")
const r =e.Router()
const {register,log} = require("../controllers/authController")

r.post("/register", register)
r.post("/login",log)

module.exports =  r