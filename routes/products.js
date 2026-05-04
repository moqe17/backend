const express=require("express"), db=require("../config/db"), auth=require("../middleware/auth");
const router=express.Router(); const admin=(req,res,next)=>req.user&&req.user.role==="admin"?next():res.status(403).json({msg:"Admin only"});
router.get("/",(req,res)=>db.query("SELECT * FROM products ORDER BY product_id DESC",(e,r)=>e?res.status(500).json({msg:"Failed to load products",error:e.message}):res.json(r)));
router.post("/",auth,admin,(req,res)=>{
 const {name,price,stock,description,image}=req.body;
 if(!name||price===undefined||stock===undefined)return res.status(400).json({msg:"Name, price and stock are required"});
 db.query("INSERT INTO products (name,price,stock,description,image) VALUES (?,?,?,?,?)",[name,price,stock,description||"",image||""],(e,r)=>e?res.status(500).json({msg:"Failed to add product",error:e.message}):res.json({msg:"Product added",product_id:r.insertId}));
});
router.delete("/:id",auth,admin,(req,res)=>db.query("DELETE FROM products WHERE product_id=?",[req.params.id],e=>e?res.status(500).json({msg:"Failed to delete",error:e.message}):res.json({msg:"Deleted"})));
module.exports=router;
