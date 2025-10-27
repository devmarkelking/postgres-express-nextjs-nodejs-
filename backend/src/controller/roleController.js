import { handleResponse } from "../lib/utils.js";
import * as roleModel from "../models/roleModel.js";

export const getAllRoles = async (_req, res, next) => {
  try {
    const roles = await roleModel.getAllRoles();
    if (!roles) {
        const error = new Error("No Roles found");
        error.statusCode = 404;
        throw error;
    }
    handleResponse(res, 200, "Roles fetched successfully", roles);
  } catch (error) {
    next(error);
  }
};
export const getRoleById = async (req, res, next) => {
  try {
    const role = await roleModel.getRoleById(req.params.id);
    if (!role) {
        const error = new Error("Role not found");
        error.statusCode = 404;
        throw error;
    }
    handleResponse(res, 200, "Role fetched successfully", role);
  } catch (error) {
    next(error);
  }
};

export const createRole = async(req, res, next) => {
    try {
        const newRole = await roleModel.createRole(req.body);
        if(!newRole) {
            const error = new Error("Something went wrong");
            error.statusCode = 400;
            throw error;
        }
        handleResponse(res, 201, "Role created successfully", newRole);
    } catch (error) {
        next(error);
    }
}

export const updateRole = async(req, res, next) => {
    try {
        const updatedRole = await roleModel.updateRole(req.params.id,req.body);
        if(!updatedRole) {
            const error = new Error("Role not found");
            error.statusCode = 400;
            throw error;
        }
        handleResponse(res, 200, "Role updated successfully", updatedRole);
    } catch (error) {
        next(error);
    }
}

export const deleteRole = async (req, res, next) => {
    try {
        const deletedRole = await roleModel.deleteRole(req.params.id);
        if(!deleteRole) {
            const error = new Error("Role not found");
            error.statusCode = 400;
            throw error;
        }
        handleResponse(res, 200, "Role updated successfully", deletedRole);
    } catch (error) {
        next(error);
    }
}