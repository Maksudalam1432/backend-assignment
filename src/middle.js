

import express from "express"

  const app=express()
// Application-global-middleware use 
//   app.use("/", (req,res,next)=>{
//   console.log(`Request Method: ${req.method}, URL: ${req.url}`);
//     next()
//   })
//   app.get("/home" , (req, res)=>{
//      res.send("home page")
//   })
//   app.listen(3000, ()=>{
//      console.log(`server stat port no http://localhost3000`)
//   })


//Route middle ware use 

function checkauth (req,res,next){

    const dasktop=true;
    if(dasktop){
         res.send("data can be succesfully");
         next()
    }
    else{
        res.send("data not can be sucess")
    }
}
    app.get("/home" , (req,res)=>{
         res.send("home page...............")
    })

app.listen(3000, ()=>{
     console.log("server start port number 3000")
})

  export default app