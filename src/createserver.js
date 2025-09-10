
import http from "http"

const server=http.createServer((req,res)=>{
    if(req.url=="/"){
        res.write("home page")
    }
    else if(req.url=="/about"){
         res.write("about page")
    }
     res.end();
})
server.listen(3000, ()=>{
     console.log("Server running on http://localhost:3000");
})

export default server