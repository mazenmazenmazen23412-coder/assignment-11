import { object } from "joi"
import { BadRequestException } from "../../utils/response/error.response"




export const validate = (Schema)=>{
      return(req,res,next)=>{
        const validationError =[]
        const reqDate =object.keys(Schema)
        reqDate.forEach(ele=>{
         const validationRes =Schema[ele].validate(req[ele],{abortEarly:false})
         if (validationRes.error) {
            validationError.push(validationRes.error)
         }
        }) 
        if (validationError.length > 0) {
            return res.status(400).json({
                success:false,
                message:"valid error",
                error:validationError
            })
        }
      }
      next()
}