import {Router} from "express";
import {register,
        login,
        verifyOTP
    } from "../controllers/register.js";

const router = Router();

router.route("/register").post(register);
router.route("/login").post(login);
router.route("/verify-otp").post(verifyOTP);

export default router;