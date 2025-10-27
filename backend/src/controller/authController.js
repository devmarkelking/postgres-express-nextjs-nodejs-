import { handleResponse } from "../lib/utils.js";
import * as authModel from "../models/authModel.js";
import * as authService from "../services/authService.js";
export const login = async(req, res, next) => {
    try {
        const user = await authService.loginUser(req.body);
        handleResponse(res, 200, "Login successful", user);
    } catch (error) {
        next(error);        
    }
}

export const register = async(req, res, next) => {
    try {
        const user = await authModel.register(req.body);

        if(!user){
            const error = new Error("Something went wrong");
            error.statusCode = 400;
            throw error;
        }
        handleResponse(res, 201, "Successfully register", user);

    } catch (error) {
        next(error);
    }
}