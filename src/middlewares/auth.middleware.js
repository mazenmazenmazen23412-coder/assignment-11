import { SEC_KEY, SEC_REF_KEY } from "../../config/config.service.js";
import { verifygeneral } from "../../utils/securty/token/token.js";
import { findById } from "../db/database.repository.js";
import { userModel } from "../db/modules/user.model.js";
import {
    BadRequestException,
    NotFoundException,
    unauthorizedException
} from "../../utils/response/error.response.js";

export const tokenType = {
    access: "access",
    refresh: "refresh"
};

const decode = async (authorization, type = tokenType.access) => {

    if (!authorization?.startsWith("Bearer ")) {
        throw BadRequestException("Invalid authorization");
    }

    const token = authorization.split(" ")[1];

    const secret = type === tokenType.access
        ? SEC_KEY
        : type === tokenType.refresh
            ? SEC_REF_KEY
            : null;

    if (!secret) {
        throw BadRequestException("Invalid token type");
    }

    const payload = verifygeneral(token, secret);

    const user = await findById({
        model: userModel,
        id: payload._id
    });

    if (!user) {
        throw NotFoundException("User not found");
    }

    return { user };
};

export const AuthMiddle = async (req, res, next) => {
    const { user } = await decode(
        req.headers.authorization,
        tokenType.access
    );

    req.user = user;
    next();
};

export const authorization = (roles = []) => {
    return (req, res, next) => {

        if (!roles.includes(req.user.role)) {
            throw unauthorizedException("You are not authorized");
        }

        next();
    };
};