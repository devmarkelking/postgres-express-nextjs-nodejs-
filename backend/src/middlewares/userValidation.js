import Joi from "joi";

export const UserSchema = Joi.object({
    firstname: Joi.string().min(3).max(50).required(),
    lastname: Joi.string().min(2).max(20).required(),
    username: Joi.string().min(6).max(20).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(8).max(20).required(),
    role_id: Joi.number().integer().required(),
    is_active: Joi.boolean().default(true)
});

export const updateUserSchema = Joi.object({
    firstname: Joi.string().min(3).max(50).optional(),
    lastname: Joi.string().min(2).max(20).optional(),
    username: Joi.string().min(6).max(20).optional(),
    email: Joi.string().email().optional(),
    password: Joi.string().min(8).max(20).required(),
    role_id: Joi.number().integer().optional(),
    is_active: Joi.boolean().optional()
});