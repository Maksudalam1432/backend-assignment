

import express from "express"

 const app=express()

  app.get("/user/:id" , (req,res)=>{
     const userid=req.params.id;

     res.send(`user id is ${userid}`)
     console.log(`user is ${userid}`)
  })

  app.listen(3000, ()=>{
     console.log("server start port number 3000")
  })

  export default app