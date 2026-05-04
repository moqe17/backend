const express=require("express"), db=require("../config/db"); const router=express.Router();
router.post("/",(req,res)=>{
 const {customerName,customerEmail,customerPhone,customerAddress,items,total}=req.body;
 if(!customerEmail||!Array.isArray(items)||!items.length)return res.status(400).json({msg:"Customer email and items required"});
 db.query("INSERT INTO orders (customer_name,customer_email,customer_phone,customer_address,total) VALUES (?,?,?,?,?)",[customerName||"",customerEmail,customerPhone||"",customerAddress||"",total||0],(e,r)=>{
  if(e)return res.status(500).json({msg:"Failed to create order",error:e.message});
  let left=items.length; const orderId=r.insertId;
  items.forEach(i=>db.query("INSERT INTO order_items (order_id,product_id,product_name,quantity,price) VALUES (?,?,?,?,?)",[orderId,i.product_id||i.id||null,i.name||"",i.qty||1,i.price||0],err=>{
   if(err)return res.status(500).json({msg:"Failed to save item",error:err.message});
   left--; if(left===0)res.json({msg:"Order placed",order_id:orderId});
  }));
 });
});
module.exports=router;
