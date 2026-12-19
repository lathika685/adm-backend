import express from "express"

import {addProduct ,getpd,getid,deleteprd,update} from "../controller/productController.js"
const router=express.Router()
router.post("/add",addProduct)
router.get("/get",getpd)

router.get("/id/:single",getid)
router.delete("/del/:pid",deleteprd)
router.put("/up/:upd",update)
export default router 