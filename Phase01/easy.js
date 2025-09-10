  
  
  

     /*
     {
      assigment 1
      import http from "http"
      
      const server =http.createServer((req,res)=>{
        
        res.write("home page")
        res.end()
        })
        
        server.listen(3000)
        
        export default server
        
        
      } 
        */



    // assigment 2
//     import express from "express";

//      const app=express()

//      app.get("/",(req,res)=>{
//        res.send("Welcome express js")
//      })
// app.listen(3000 ,()=>{
//   console.lo
// g("server start port ")
// })

//  assigment 3

// import express  from "express";

//  const app=express()
//  app.get("/About",(req,res)=>{
//   res.send("About page")
//  })
//  app.get("/Home",(req,res)=>{
//   res.send("Home page")
//  })
//  app.listen(3000)

// assigment 5
import express  from "express";
 const app=express()
app.get("/home", (req,res)=>{
  const name=req.query.name

  if(name){
     res.send(`hello ${name}`)
  }
  else{
     res.send("hello guest")
  }
})
 app.listen(3000)

export default app;