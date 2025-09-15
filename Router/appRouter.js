import express from "express"
import upload from "../middleware/upload.js";
import { appcontroller } from "../controller/appcontroller.js";
// import { appcontroller } from "../controller/appcontroller.js"
 let appRouter=express.Router()
 appRouter.post('/analyze',upload,appcontroller)
 export default appRouter


