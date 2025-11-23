import 'dotenv/config'
import express from 'express';
import connectDb from './db/db.js';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import morgan from 'morgan';
import userRoutes from "./routes/user.routes.js";
connectDb();

const app = express();
app.use(cors());
app.use(morgan('dev'));
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({extended:true}))

app.use("/users",userRoutes);


app.get("/",(req,res)=>{
    res.send("Hello");
})

export default app;