import express from "express";
import * as roleController from "../controllers/roleController.js";
import { protect } from "../middlewares/authMiddleware.js";
import { roleSchema, updateRoleSchema, validate } from "../middlewares/index.js";

const router = express.Router();
router.use(protect);// everything below this requires token

router.get('/roles', roleController.getAllRoles);
router.get('/role/:id', roleController.getRoleById);
router.post('/role', validate(roleSchema), roleController.createRole);
router.put('/role/:id', validate(updateRoleSchema), roleController.updateRole);
router.delete('/role/:id', roleController.deleteRole);

export default router;