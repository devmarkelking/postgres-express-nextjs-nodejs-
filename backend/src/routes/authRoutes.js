import express from "express";
import { login, register } from "../controller/authController.js";
import { checkDuplicateEmail } from "../middlewares/checkDuplicateEmail.js";
import { checkRoleExists } from "../middlewares/checkRoleExists.js";
import { loginSchema, registerSchema, validate } from "../middlewares/index.js";
const router = express.Router();

router.post(
    '/register', 
    validate(registerSchema),
    checkRoleExists,
    checkDuplicateEmail,
    register
);
router.get('/login', validate(loginSchema), login);

export default router;