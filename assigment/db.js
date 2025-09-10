import mongoose from "mongoose";

 const connectdb= async ()=>{
      try {
         await mongoose.connect("mongodb://localhost:27017/crud")
         console.log(" connect db succesfully")
      }
      catch (error){
         console.log("connect db failed")
      }
  }

  export default connectdb

  