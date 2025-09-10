
  import express from "express";

    const app =express();

   app.use((req, res,next) => { 
  console.log("Global middleware chala!");
  next()
}); 

app.get("/user", (req,res)=>{
   res.send("hello users")
})
app.get("/login", (req,res)=>{
   res.send("hello ")
})
app.listen(3000)

export default app;