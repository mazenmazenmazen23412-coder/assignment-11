import argon2 from "argon2";
import bcrypt from "bcrypt";
import { text } from "express";

export const hash = async({Text,target})=>{
    let cipherText 
    switch (target) {
        case 'argon':
            cipherText = await argon2.hash(Text) 
            break;
    
        default:
            cipherText =await bcrypt.hash(Text,12)
            break;
    }
    return cipherText
}
export const compare =async ({Text,cipherText,target})=>{
    let result 
    switch (target) {
        case 'argon':
            result = await argon2.verify(cipherText,Text)
            break;
    
        default:
            result = await bcrypt.compare(Text,cipherText)
            break;
    }
    return result
}
