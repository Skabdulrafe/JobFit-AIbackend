import express from 'express'
const app=express();//create instance of express
import bodyParser from 'body-parser';
import dotenv from 'dotenv' 
 import cors from 'cors';
import appRouter from './Router/appRouter.js';
dotenv.config();//it loads 
 app.use(cors())
app.use(bodyParser.urlencoded({extended:false}))//for url encoded data
app.use(express.json())//for parsing json data
 app.use('/app', appRouter)
app.listen(process.env.PORT,()=>{
    console.log(`the server statrted at http://localhost:${process.env.PORT} `);
})

