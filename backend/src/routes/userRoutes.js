import express from "express";
import * as userController from "../controllers/userController.js";
import { protect } from "../middlewares/authMiddleware.js";
import { UserSchema, updateUserSchema, validate } from "../middlewares/index.js";

const router = express.Router();
router.use(protect);// everything below this requires token

router.get('/user/:id', userController.getUserById);
router.post('/user', validate(UserSchema), userController.createUser);
router.put('/user/:id', validate(updateUserSchema), userController.updateUser);
router.delete('/user/:id', userController.deleteUser);
// user role
router.get('/users', userController.getAllUsersWithRole);
router.get('/user/:id/role', userController.getUserRoleById);

export default router;