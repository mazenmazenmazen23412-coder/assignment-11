import express from "express";
import dotenv from "dotenv";
import bootstrib from "./src/app.controller.js";
import { PORT } from "./config/config.service.js";

const app = express()

const Port = PORT


bootstrib(app, express)




app.listen(Port, () => {
    console.log("server is running....");
    
})