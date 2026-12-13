import jwt from "jsonwebtoken";

export const generaltoken = (payload, secretkey, optins) => {
    const token = jwt.sign(payload, secretkey, optins)
    return token
}

export const verifygeneral = (token, secretkey, optins) => {
    const payload = jwt.verify(token, secretkey, optins)
    return payload
}