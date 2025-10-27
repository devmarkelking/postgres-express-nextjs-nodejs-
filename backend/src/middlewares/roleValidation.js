import Joi from "joi";

export const createRoleSchema = Joi.object({
  name: Joi.string().min(3).max(30).required(),
  is_active: Joi.boolean().default(true),
  description: Joi.string().max(255).allow(null, ''),
});

export const updateRoleSchema = Joi.object({
  name: Joi.string().min(3).max(30).optional(),
  is_active: Joi.boolean().optional(),
  description: Joi.string().max(255).allow(null, ''),
});