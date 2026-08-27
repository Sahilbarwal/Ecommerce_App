import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import { connect } from 'mongoose'
import connnectDB from './config/mongodb.js'
import connectCloudinary from './config/cloudinary.js'
import userRouter from './routes/userRoute.js'

// App config

const app = express()
const port = process.env.PORT || 4000
connnectDB() 
connectCloudinary()

// middlewares 

app.use(express.json())
app.use(cors())


// api endpoints
app.use('/api/user', userRouter)

app.get('/',(req,res)=>{
    res.send("API Working")
})


app.listen(port, ()=> console.log('server started on  PORT : '+ port))