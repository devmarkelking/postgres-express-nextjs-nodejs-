import * as userModel from "../models/userModel.js";
import { BadRequestError, NotFoundError } from "../utils/appError.js";
import { handleResponse } from "../utils/responseHandler.js";

export const getUserById = async (req, res, next) => {
   try {
    const user = await userModel.getUserById(req.params.id);
    if(!user) throw NotFoundError("Something went wrong");

    handleResponse(res, 200, "User fetched successfully", user);

  } catch (error) {
    next(error);
  }
};

export const createUser = async(req, res, next) => {
    try {
        // const { name, email } = req.body;
        const newUser = await userModel.createUser(req.body);
        if(!newUser) throw NotFoundError("Something went wrong");

        handleResponse(res, 201, "User created successfully", newUser);

    } catch (error) {
        next(error);
    }
}

export const updateUser = async(req, res, next) => {
    try {

        const updatedUser = await userModel.updateUser(req.params.id,req.body);

        if(!updatedUser) throw NotFoundError("User not found");

        handleResponse(res, 200, "User updated successfully", updatedUser);

    } catch (error) {
        next(error);
    }
}

export const deleteUser = async (req, res, next) => {
    try {
        const deletedUser = await userModel.deleteUser(req.params.id);

        if(!deletedUser) throw NotFoundError("User not found");

        handleResponse(res, 200, "User deleted successfully", deletedUser);

    } catch (error) {
        next(error);
    }
}
// Users with Role
export const getUserRoleById = async (req, res, next) => {
  try {

    const user = await userModel.getUserRoleById(req.params.id);

    if (!user) throw NotFoundError("User not found");

    handleResponse(res, 200, "User fetched successfully", user);

  } catch (error) {
    next(error);
  }
};

export const getAllUsersWithRole = async (_req, res, next) => {
  try {

    const users = await userModel.getAllUsersWithRole();

    if (!users || users.length === 0) throw BadRequestError("No Users found");

    handleResponse(res, 200, "User fetched successfully", users);

  } catch (error) {
    next(error);
  }
};