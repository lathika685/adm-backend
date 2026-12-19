import mongoose from "mongoose";
const mongoURL="mongodb://localhost:27017/student"
 export const connectDB =async()=>{
try{

const mongoCon = await mongoose.connect(mongoURL)
console.log("mongodb coonected")
}catch(error){
console.log(error)    
}   
}
