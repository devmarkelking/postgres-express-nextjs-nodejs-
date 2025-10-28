import { signToken } from "../config/jwt.js";
import * as authModel from "../models/authModel.js";
import * as authService from "../services/authService.js";
import { AppError } from "../utils/appError.js";

export const login = async(req, res, next) => {
    try {
        const user = await authService.loginUser(req.body);

        // create JWT
        const token = signToken({ id: user.id, role: user.role_id });
        
        return res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            user: { username: user.username, email: user.email, role: user.role_id },
        });
        
    } catch (error) {
        next(error);        
    }
}

export const register = async(req, res, next) => {
    try {
        const user = await authModel.register(req.body);

        if(!user){
            const error = new AppError(400,"Something went wrong");
        }

        // Create JWT (optional: log in immediately after registration)
        const token = signToken({ username: user.username, email: user.email, role: user.role_id });

        return res.status(201).json({
            success: true,
            message: "Registration successful",
            token,
            user,
        });
    } catch (error) {
        next(error);
    }
}