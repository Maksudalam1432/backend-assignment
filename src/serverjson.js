
import express from "express"

 const app=express();

 app.get("/", (req,res)=>{
    const product=[
        {name:"maksud" , id :2}, 
        {name:"maksud1" , id :20}, 
    ]
    res.json(product)
 })
 app.get("/about", (req,res)=>{
     const product1={name:"nikhil" , id:20, add:"jaipur"}
     res.json(product1)
 })

 app.listen(3000, ()=>{
     console.log(`server running on http://localhost3000`)
 })

 export default app