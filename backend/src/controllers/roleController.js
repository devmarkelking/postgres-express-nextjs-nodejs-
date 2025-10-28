import * as roleModel from "../models/roleModel.js";
import { BadRequestError, NotFoundError } from "../utils/appError.js";
import { handleResponse } from "../utils/responseHandler.js";

export const getAllRoles = async (_req, res, next) => {
  try {

    const roles = await roleModel.getAllRoles();
    
    if (!roles) throw BadRequestError("No Roles found");
       
    handleResponse(res, 200, "Roles fetched successfully", roles);

  } catch (error) {
    next(error);
  }
};
export const getRoleById = async (req, res, next) => {
  try {
    const role = await roleModel.getRoleById(req.params.id);
   
    if (!roles) throw BadRequestError("Role not found");

    handleResponse(res, 200, "Role fetched successfully", role);

  } catch (error) {
    next(error);
  }
};

export const createRole = async(req, res, next) => {
    try {

        const newRole = await roleModel.createRole(req.body);

        if(!newRole) throw NotFoundError("Something went wrong");
           
        handleResponse(res, 201, "Role created successfully", newRole);

    } catch (error) {
        next(error);
    }
}

export const updateRole = async(req, res, next) => {
    try {

        const updatedRole = await roleModel.updateRole(req.params.id,req.body);

        if(!updatedRole) throw NotFoundError("Role not found");
         
        handleResponse(res, 200, "Role updated successfully", updatedRole);

    } catch (error) {
        next(error);
    }
}

export const deleteRole = async (req, res, next) => {
    try {

        const deletedRole = await roleModel.deleteRole(req.params.id);

        if(!deleteRole) throw NotFoundError("Role not found");
        
        handleResponse(res, 200, "Role updated successfully", deletedRole);
        
    } catch (error) {
        next(error);
    }
}