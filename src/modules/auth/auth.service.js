import { model } from "mongoose";
import { SEC_KEY, SEC_REF_KEY } from "../../../config/config.service.js";
import { BadRequestException, conflictException, NotFoundException } from "../../../utils/response/error.response.js";
import { successResponse } from "../../../utils/response/success.response.js";
import { generaltoken, verifygeneral } from "../../../utils/securty/token/token.js";
import { create, findById, findOne } from "../../db/database.repository.js";
import { userModel } from "../../db/modules/user.model.js";
import { decode } from "jsonwebtoken";
import { tokenType } from "../../middlewares/auth.middleware.js";
import { SendEmail } from "../../../utils/Email/sendEmail.js";
import { generateHtml } from "../../../utils/Email/html.js";
import { createOtp } from "../../../utils/Email/otp.js";
import { hash } from "argon2";
import { compare } from "bcrypt";
import { encrypto } from "../../../utils/securty/crypto/crypto.security.js";
import { OAuth2Client } from "google-auth-library";
import { GOOGLE_CLIENT_ID, SEC_KEY, SEC_REF_KEY } from "../../../config/config.service.js";
import { providerEnum } from "../../../utils/enums/user.enum.js";

export const signup = async (req, res) => {
    const { name,
         email,
          password,
          phone,
           age
        } = req.body;
    
    if(await findOne({model: userModel,filter:{email} })) 
    throw conflictException("user already exist")
const otp = createOtp()
const cipherText=await hash({Text:password,target:'argon'})
const encryptedphone =  encrypt(phone)
    const user = await create({
        model: userModel,
        data:[{name,
             email,
              password:cipherText 
              ,phone:encryptedphone
              ,age
              ,otp:{
                code:otp,
                expire:Data.now() + 5 *60* 1000 
              }
             }]
    })

     SendEmail({
        to:usercreated.email,
        subject:'confirm your email',
        html:generateHtml(otp)
     })
    return successResponse({
        res,
        message: "user created successfully",
        data:{user}
})
}

export const login = async (req, res) => {
    const { email, password } = req.body;
    const user = await findOne({
        model: userModel,
        filter: { email },
        select:'email name phone'
    })
    if (!user) throw NotFoundException("user not found") 
    const token = generaltoken({
        _id: user._id,
        email:user.email
    },
        SEC_KEY,
        {
            expiresIn:"1H"
        }
    )
    if (!(await compare({
        Text:password,
        cipherText:user.password,
        target:"argon"
    }))) {
        
    }
    const refreshToken = generaltoken({
        _id:user._id,
        email:user.email
    },
    SEC_REF_KEY,
    {
        expiresIn:"7D"
    }
)
    
    successResponse({
        res,
        message: "user logged successfully",
        data: {
            accessToken,
            refresh
        }
    })
    
}

export const confirmedEmail =async(req,res)=>{
    const {otp,email} = body 
    const user = await findOne({
        model:userModel,
        filter:email
    })
    if (user.emailconfirmed) {
        return BadRequestException("email already exist")
    }
    if (!user.otp) {
        return BadRequestException("invalid otp")
    }
    if(user.otp.expire < Date.now()){
        return BadRequestException("otp expire") 
    }
    if (user.otp.code != otp) {
        return BadRequestException("invalid otp")
    }
    user.emailconfirmed = true
    user.otp =undefined
    await user.save()
    return successResponse({
        res,
        message:'confirmed'

    })
}

export const profile = (req,res) => {
    
    return successResponse({
        res,
        message: "done",
        data: {
            user:req.user
        }
    })
}

export const refreshToken = async(req,res,next)=>{
    const authorization =req.headers.authorization
  const {user} = await decode(authorization,tokenType.refresh)
    const accessToken = generaltoken({
        _id:user._id,
        email:user.email
    },
    SEC_KEY,
    {
        expiresIn:"1H"
    }
)
return successResponse({
    res,
    message:"okay",
    data:{
        accessToken
    }
})
}
const googleClient = new OAuth2Client(GOOGLE_CLIENT_ID);
export const googleLogin = async (req, res) => {

    const { idToken } = req.body;

    if (!idToken) {
        throw BadRequestException("Google token is required");
    }

    let ticket;

    try {
        ticket = await googleClient.verifyIdToken({
            idToken,
            audience: GOOGLE_CLIENT_ID
        });
    } catch (error) {
        throw BadRequestException("Invalid Google token");
    }

    const payload = ticket.getPayload();

    if (!payload || !payload.email || !payload.email_verified) {
        throw BadRequestException("Google email is not verified");
    }

    const { email, name, sub } = payload;

    let user = await findOne({
        model: userModel,
        filter: { googleId: sub }
    });

    if (!user) {

        user = await findOne({
            model: userModel,
            filter: { email }
        });

        if (user) {

            if (user.googleId && user.googleId !== sub) {
                throw conflictException("Google account conflict");
            }

            user.googleId = sub;
            await user.save();

        } else {

            user = await create({
                model: userModel,
                data: {
                    name,
                    email,
                    googleId: sub,
                    provider: providerEnum.google
                }
            });

        }
    }

    const accessToken = generaltoken(
        {
            _id: user._id,
            email: user.email
        },
        SEC_KEY,
        {
            expiresIn: "1H"
        }
    );

    const refreshToken = generaltoken(
        {
            _id: user._id,
            email: user.email
        },
        SEC_REF_KEY,
        {
            expiresIn: "7D"
        }
    );

    return successResponse({
        res,
        message: "Google login successfully",
        data: {
            accessToken,
            refreshToken,
            user
        }
    });
};
