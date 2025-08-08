const jwt=require('jsonwebtoken')
const verifyToken=(req,res,next)=>{
  const authHeader = req?.headers?.authorization;
  const token = authHeader && authHeader.startsWith("Bearer ") ? authHeader.split(" ")[1] : null;
  
   if(!token){
    return res.status(401).json({message:"Token is required"})
   }
   try{
    const decodeToken=jwt.verify(token,process.env.JWT_SECRET)
    req.user=decodeToken
    console.log(req.user)
    next()

   }catch(error){
    return res.status(401).json({message:"Token is not valid"})

   }
}
module.exports=verifyToken;