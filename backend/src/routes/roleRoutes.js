import express from "express";
import * as roleController from "../controller/roleController.js";
import { createRoleSchema, updateRoleSchema, validate } from "../middlewares/index.js";

const router = express.Router();

router.get('/roles', validate(createRoleSchema), roleController.getAllRoles);
router.get('/role/:id', validate(createRoleSchema), roleController.getRoleById);
router.post('/role', validate(createRoleSchema), roleController.createRole);
router.put('/role/:id', validate(updateRoleSchema), roleController.updateRole);
router.delete('/role/:id', validate(createRoleSchema), roleController.deleteRole);

export default router;