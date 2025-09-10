
import express from "express";
import connectdb from "./db.js";
import User from  "./model.js"
 const app=express()
  app.use(express.json())

 app.post("/User",  (req,res)=>{
  const user= new User(req.body)
  user.save()
  res.send("data can be insert")
 }
)  

app.get("/Users", async (req ,res)=>{

  const users=await User.find()
  res.json(users)
}
)
app.get("/Users/:id" , async (req,res)=>{
  const users=await User.findById(req.params.id)
  res.json(users)

})

app.put("/Users/:id", async (req,res)=>{
   const users=await User.findByIdAndUpdate(req.params.id,req.body)
   res.json({message :"update scuuesfully", users})
})


app.delete("/users/:id", async (req, res) => {
  
    const user = await User.findByIdAndDelete(req.params.id);

    res.send("maksk")
    
});





 app.listen(3000, ()=>{
   connectdb()
   console.log("server start on port http://localhost:3000")
  })

 export default  app