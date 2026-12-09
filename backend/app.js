import cors from "cors";
import express from "express";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import errorHandler from "./middleware/errorHandler.js";
import studentRouter from "./route/studentRouter.js";
import aiRouter from "./route/aiRouter.js";

const app=express();

app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true
}));

app.use(cookieParser());
app.use(cors({
    origin: "http://localhost:5173" ,
    credentials: true
}));

//read json data from request body


app.use(express.json()); //read json data from request body
app.use("/api/ai",aiRouter)
app.use(helmet()); //adding security header
app.use("/api/students",studentRouter);

//creating simple api route
app.get("/api/student",(req,res)=>{
    res.json({
        "message":"student api"
    });
});
app.get("/health",(req,res)=>{
    res.status(200).json({
        success: true,
        message: "Backend is running",

    });
});



app.use(errorHandler);
export default app;