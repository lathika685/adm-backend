import student from "../models/student.js";
import products from "../models/products.js";
 export const addProduct= async(req,res)=>{
    try {
      const {pname,pprice,pimage}= req.body;
      const newProduct=await products.create({
      pname:pname,
      pprice:pprice,
      pimage:pimage
      })
      res.json({
        message:"data added",
        success:true 
      })
    } catch (error) {
        console.log(error)
        res.json({
        message:"failed to add data ",
        success:false
          })
}
}

 export const getpd=async(req,res)=>{
  try {
    const prod=await products.find()
    res.json({
        message:"data retrived",
        success:true,
        data:prod
    })
    
  } catch (error) {
 
    res.json({
        message:"data not  retrived",
        success:false
    
  })
}
}
export const getid=async(req,res)=>{
    try {
     const prodid=req.params.single;
     const proddata=await products.findById(prodid)
     res.json({
        message:"Retrived",
        success:true,
        dataid:proddata
     })  
    } catch (error) {
         console.log("error")
        res.json({
        
        message:" not Retrived",
        success:false
    })
        
    }
}
 export const deleteprd = async(req,res)=>{
  try {
    const delid=req.params.pid;
    const deleteprd=await products.findByIdAndDelete(delid)
    res.json({
      message:"deleted successfully",
      success:true

    })
  } catch (error) {
    console.log(error)
    res.json({
      message:" not deleted successfully",
      success:false

    })
    
  }
}
 export const update=async(req,res)=>{
  try {
    const updatepd=req.params.upd;
    const {pname,pprice,pimage}=req.body;
    const updateprd=await products.findByIdAndUpdate(updatepd ,{
      pname:pname,
      pprice:pprice,
      pimage:pimage},
      {new:true}
    )
    res.json({
      message:"updated successfully",
      success:true,
      data:updateprd
    })
  } catch (error) {
    console.log(error)
    res.json({
      message:"failed to update",
      success:false
    })
    
  }
}
 
