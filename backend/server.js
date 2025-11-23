import 'dotenv/config'
import express from "express";
import app from "./app.js";
import http from "http";
const server = http.createServer(app);

const port = process.env.PORT;


server.listen(port,()=>{
    console.log("The app is listening to port",port);
})