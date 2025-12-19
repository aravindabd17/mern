const jwt=require("jsonwebtoken");
const authMiddleware=(req,res,next)=>{
    const token=req.headers.authorization?.split(" ")[1];
    if(!token)
        res.status(401).json({message:"No token, Authentication denied!"});
    const decoded=jwt.verify(token,process.env.SECRET_KEY);
    req.user=decoded.id;
    next();
}

module.exports=authMiddleware;