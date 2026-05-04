const express=require("express"); const cors=require("cors"); require("dotenv").config();
const app=express(); app.use(cors({origin:"*"})); app.use(express.json({limit:"15mb"}));
app.get("/",(req,res)=>res.json({message:"Giraffe backend is running"}));
app.use("/api/auth",require("./routes/auth"));
app.use("/api/products",require("./routes/products"));
app.use("/api/orders",require("./routes/orders"));
const PORT=process.env.PORT||5000; app.listen(PORT,()=>console.log("Server running on "+PORT));
