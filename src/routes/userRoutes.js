const express=require('express')
const verifyToken =require('../middlewares/authMiddleware')
const authizedRoles=require('../middlewares/roleMIddleware')

const router=express.Router()

//only admin 
router.get("/admin",verifyToken,authizedRoles("admin"),(req,res)=>{
  res.json({message:"welcome admin "})
})
//only manager
router.get("/manager",verifyToken,authizedRoles("admin","manager"),(req,res)=>{
  res.json({message:"welcome manager "})
})
//all 
router.get("/user",verifyToken,authizedRoles("admin","user","manager"),(req,res)=>{
  res.json({message:"welcome user "})
})

module.exports=router;