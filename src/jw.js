
import express from "express"
import bcrypt, { hash } from "bcrypt"
import jwt from "jsonwebtoken"
import cookiesparser from "cookie-parser"
 const app=express()

 app.use(cookiesparser())

 // set cookies
// app.get("/", (req , res)=>{
//     res.cookie("name", "maksud");
//     res.send("done")
// })
//bcrypt inc
// app.get("/",(req,res)=>{
//     bcrypt.genSalt(10, (err,salt)=>{
//         bcrypt.hash("shazadalam",salt,(err,hash)=>{
//             console.log(hash)
//         })
//     })
//     res.send("done")
// })


// bcrypt d
//  app.get("/" , (req,res)=>{
//       res.send("working")
//       bcrypt.compare("shazalalam","$2b$10$aic2HP9ckC5NUUNb3tLQw.bzNpbil/1RSOHUFqay0CrZr0kpZ8IVO", function(err, result) {
//         console.log(result)
   
//  });
//  })


/// use jwt
app.get("/", function(req , res){
    let token=jwt.sign({email:"badre102@gmail.com"}, "badre789")
    res.cookie("token", token)
    res.send("done")
    console.log(token)
})

app.get("/read", function(req,res){
    let data=jwt.verify(req.cookies.token, "badre789")
    res.send("data succesfully")
    console.log(data)
})

 app.listen(3000 , ()=>{
     console.log("server start on http://localhost3000")
 })

 export default app