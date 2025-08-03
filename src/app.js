import express from "express";
import healthCheckRouter from './routes/healthcheck.route.js'
import userRouter from './routes/user.route.js'
import cookieParser from "cookie-parser";
import { errorHandler } from "./utils/error.middleware.js";


const app = express()

app.use(express.json());
app.use(express.urlencoded({extended:true, limit:"16kb"}))
app.use(express.static("public"))
app.use(cookieParser())


// Routes
app.use("/api/v1/healthcheck", healthCheckRouter)
app.use("/api/v1/users", userRouter)
app.use(errorHandler)



export {app}