import  Express from "express";
import mongoose from "mongoose";
const product=new mongoose.Schema({
 pname:{type:String},
    pprice:{type:Number},
    pimage:{type:String},
       
})
export default mongoose.model("product ",product)
