const jwt=require("jsonwebtoken");
module.exports=(req,res,next)=>{
 let token=req.header("Authorization");
 if(!token)return res.status(401).json({msg:"No token provided"});
 if(token.startsWith("Bearer "))token=token.slice(7);
 try{req.user=jwt.verify(token,process.env.JWT_SECRET||"giraffe_secret"); next();}
 catch{return res.status(401).json({msg:"Invalid token"});}
};
