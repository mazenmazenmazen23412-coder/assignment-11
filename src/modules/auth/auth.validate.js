import joi from "joi";

export const signupSchema = {
    body:joi.object({
        name:joi.string().min(2).max(30).required(),
        email:joi.string().min(2).max(30).required(),
        password:joi.string().min(2).required(),
        phone:joi.string().required().min(10),
        age:joi.number().required()
    })
}
export const loginSchema = {
    body:joi.object({
         email:joi.string().min(2).max(30).required(),
        password:joi.string().min(2).required()
    })
}


export const googleLoginSchema = {
    body: joi.object({
        idToken: joi.string().required()
    })
};
