import Joi from "joi";

export const loginSchema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().min(8).max(20).required()
});

export const registerSchema = Joi.object({
    firstname: Joi.string().min(3).max(50).required(),
    lastname: Joi.string().min(2).max(20).required(),
    username: Joi.string().min(8).max(20).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(8).max(20).required(),
    confirmPassword: Joi.ref("password"), // must match password
    role_id: Joi.number() // optional
})