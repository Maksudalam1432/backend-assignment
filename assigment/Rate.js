import express from "express";
import ratelimit from "express-rate-limit"
 const app=express()
 

  const limiter=ratelimit({
     windowMs:1000*5*2 ,
     max:3,
     message:"please try again"
  })
  app.use(limiter)

  app.get("/user", (req,res)=>{
    res.send("hello duniya")
  })
  app.listen(3000)

  export default app