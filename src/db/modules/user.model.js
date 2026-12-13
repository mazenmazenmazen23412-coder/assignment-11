import mongoose, { Schema, Mongoose, set, get } from "mongoose"

import { providerEnum } from "../../../utils/enums/user.enum.js";
import { decrypt, encrypt } from "../../../utils/securty/crypto/crypto.security.js";
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required:true
    },
    email: {
        type: String,
        required:true
    },
    password: {
        type: String,
        required: function () {
            return this.provider === providerEnum.system
        }
    },
    phone: {
        type: String,
        set:function(value){
            return encrypt(value)
        },
        get:function(value){
            if (value) {
                return decrypt(value)
            }  
        }
    },
    age: {
        type: Number,
        min: 18,
        max:60
    },
    provider: {
        type: Number,
        enum: Object.values(providerEnum),
        default:providerEnum.system
    },
    otp:{
        code:String,
        expire:Data
    },
    googleId: {
    type: String,
    unique: true,
    sparse: true
},
    
})
export const userModel = mongoose.model("user",userSchema)

