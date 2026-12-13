import { Router } from "express";
import { confirmedEmail, login, profile, signup } from "./auth.service.js";
import { AuthMiddle, authorization } from "../../middlewares/auth.middleware.js";
import { ROleEnum } from "../../../utils/enums/user.enum.js";
import { validate } from "../../middlewares/validation.middleware.js";
import { signupSchema } from "./auth.validate.js";

const router = Router()
router.post("/signup", validate(signupSchema),signup)
router.post("/confirm-email",confirmedEmail )
router.post("/login", login)
router.get("/profile",AuthMiddle,authorization([
    ROleEnum.admin
]),profile)
router.post(
    "/create",
    AuthMiddle,
    authorization([ROleEnum.admin]),
    createUser
);
import { googleLogin } from "./auth.service.js";
import { googleLoginSchema } from "./auth.validate.js";

router.post(
    "/google-login",
    validate(googleLoginSchema),
    googleLogin
);
export default router
