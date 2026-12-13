
import nodemailer from "nodemailer";

export const SendEmail= async({to,subject,html})=>{
    const transporter = nodemailer.createTransport({
        host:"smtp.example.com",
        port:587,
        service:"gmail",
        auth:{
            user,
            pass
        }
    })
    const info = await transporter.sendMail({
from:'"example team"<team@example.com>',
to,
subject,
html
    })
    console.log(info.accepted);
    
}



