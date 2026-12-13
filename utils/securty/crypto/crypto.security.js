import crypto from "node:crypto";
import { buffer } from "node:stream/consumers";
import test from "node:test";


const IV_length = 16
const ENCRYPTO_SECRET_KEY 

export const encrypt = (text)=>{
    const iv =crypto.randomBytes(IV_length)
    const cipher =crypto.createCipheriv("aes-256-cbc",ENCRYPTO_SECRET_KEY,iv)
    let encryptedDate = cipher.update(text,'utf-8',ENCRYPTO_SECRET_KEY,'hex')
    encryptedDate += cipher.final('hex')
    return `${iv.toString('hex')}:${encryptedDate}`
}
export const decrypt =(encryptedDate)=>{
    const [iv,encryptedText ] = encryptedDate.split(":")
    const binaryLikeIv = Buffer.from(iv,'hex')
    const decipher =crypto.createCipheriv("aes-256-cbc",ENCRYPTO_SECRET_KEY,binaryLikeIv)
    let decryptDate =decipher.update(encryptedText,'hex','utf-8')
    decryptDate += decipher.final("utf-8")
    return decryptDate
}