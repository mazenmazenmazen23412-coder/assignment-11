import mongoose from "mongoose"
import { DB_URL } from "../../config/config.service.js";

export const connection = () => {
    ( mongoose.connect(DB_URL)).then(() => {
        console.log("server connected successfully");
        
    })
        .catch((err) => {
        console.log("db connected failed",err);
        
    })
}