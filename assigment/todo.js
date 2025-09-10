

// import express from "express";

// const app=express()
//  app.use(express.json())

//  let todo=[];
//     let counter=1;

//     app.post("/todo", (req,res)=>{
//         const {task}=req.body;
//         if(!task) return res.status(400).json({error:"empty "})
//         const newtodo={id: counter,task};
//        todo.push(newtodo)
//        res.status(201).json(newtodo)
//     }
//     )

//    app.get("/todolist" , (req,res)=>{
//     res.json(todo)
//    }) 

//    app.put("/todo/:id",  (req,res)=>{
//     const id=parseInt(req.params.id)
//     const {task ,done}=req.body

//       const todos = todo.find(todo => todo.id === id);
//   if (!todos) {
//     return res.status(404).json({ error: "Todo not found" });
//   }

//   if (task !== undefined) todos.task = task;
//   if (done !== undefined) todos.done = done;

//   res.json(todo);
// });


// app.delete("/todos/:id", (req, res) => {
//   const id = parseInt(req.params.id);
//   todo = todo.filter(todo => todo.id !== id);
//   res.json({ message: `Todo with id ${id} deleted` });
// });

// app.listen(3000)

// export default app


