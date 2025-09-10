
import express from "express"
import bodyParse  from "body-parser"
import mongoose from "mongoose"
 const app=express()  

app.use(bodyParse.urlencoded({extended:false}))
app.use(express.json())

  mongoose.connect("mongodb://localhost:27017/sample").then(()=>{
    console.log("connect successfully")
  })
  .catch((err)=>{
      console.log("failed connected")
  })
 const prouctsechma= new mongoose.Schema ({
    name:String,
    description:String,
    price:Number
 })

 const PRODUCT=new mongoose.model("product" ,prouctsechma)

 app.post("/api/product", async(req,res)=>{

   const product=await PRODUCT.create(req.body);
   res.status(201).json({
      success:true,
      product
   })
    
 })
 app.get("/api/pro",async (req,res)=>{
   const pro=await PRODUCT.find()

   res.status(200).json({
      success:true,
      pro
   })
 })


app. put( "/api0/product/:id" , async (req, res )=>{
let product =await PRODUCT. findById(req.params.id);
product =await PRODUCT.findByIdAndUpdate(req.params.id,req.body)

res. status(200).json({
success : true,
product
})
})

 app.listen(3000, ()=>{
    console.log("server start http://localhost3000")
 })

 export default app