const express=require("express"), bcrypt=require("bcryptjs"), jwt=require("jsonwebtoken"), db=require("../config/db");
const router=express.Router(); const ADMIN_CODE=process.env.ADMIN_SECRET_CODE||"G!raff3@Store#26";
const token=u=>jwt.sign({id:u.user_id,role:u.role,email:u.email},process.env.JWT_SECRET||"giraffe_secret",{expiresIn:"7d"});
router.post("/register",async(req,res)=>{
 const {name,email,password,role,adminCode,country,countryCode,phone,fullPhone}=req.body;
 if(!name||!email||!password)return res.status(400).json({msg:"Name, email and password are required"});
 const safeRole=role==="admin"?"admin":"customer";
 if(safeRole==="admin"&&adminCode!==ADMIN_CODE)return res.status(403).json({msg:"Invalid admin code"});
 db.query("SELECT * FROM users WHERE email=?",[email],async(err,ex)=>{
  if(err)return res.status(500).json({msg:"Database error",error:err.message});
  if(ex.length)return res.status(400).json({msg:"Email already exists"});
  const hash=await bcrypt.hash(password,10);
  db.query("INSERT INTO users (name,email,password,role,country,country_code,phone,full_phone) VALUES (?,?,?,?,?,?,?,?)",
  [name,email,hash,safeRole,country||"",countryCode||"",phone||"",fullPhone||""],(e,r)=>{
   if(e)return res.status(500).json({msg:"Failed to register",error:e.message});
   const user={user_id:r.insertId,name,email,role:safeRole,country,countryCode,phone,fullPhone};
   res.json({msg:"User registered",token:token(user),user:{id:r.insertId,name,email,role:safeRole,country,countryCode,phone,fullPhone}});
  });
 });
});
router.post("/login",(req,res)=>{
 const {email,password}=req.body;
 db.query("SELECT * FROM users WHERE email=?",[email],async(err,result)=>{
  if(err)return res.status(500).json({msg:"Database error",error:err.message});
  if(!result.length)return res.status(404).json({msg:"User not found"});
  const u=result[0]; const ok=await bcrypt.compare(password,u.password);
  if(!ok)return res.status(400).json({msg:"Invalid password"});
  res.json({msg:"Login successful",token:token(u),user:{id:u.user_id,name:u.name,email:u.email,role:u.role,country:u.country,countryCode:u.country_code,phone:u.phone,fullPhone:u.full_phone}});
 });
});
module.exports=router;
