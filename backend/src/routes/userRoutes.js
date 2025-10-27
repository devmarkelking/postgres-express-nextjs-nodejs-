import express from "express";
import * as userController from "../controller/userController.js";
import { UserSchema, updateUserSchema, validate } from "../middlewares/index.js";

const router = express.Router();

router.get('/user/:id', validate(UserSchema), userController.getUserById);
router.post('/user', validate(UserSchema), userController.createUser);
router.put('/user/:id', validate(updateUserSchema), userController.updateUser);
// user role
router.get('/users', validate(UserSchema), userController.getAllUsersWithRole);
router.get('/user/:id/role', validate(UserSchema), userController.getUserRoleById);


export default router;