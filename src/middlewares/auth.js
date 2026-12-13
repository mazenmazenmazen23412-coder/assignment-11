import jwt from "jsonwebtoken";

export const auth = (req, res, next) => {
    const token = req.headers.token;

    const decoded = jwt.verify(token, "secretKey");

    req.userId = decoded.userId;

    next();
};