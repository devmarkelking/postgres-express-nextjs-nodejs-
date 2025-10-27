import { handleResponse } from "../lib/utils.js";
import * as userModel from "../models/userModel.js";


export const getUserById = async (req, res, next) => {
  try {
    const user = await userModel.getUserById(req.params.id);
    if (!user) {
        const error = new Error("User not found");
        error.statusCode = 404;
        throw error;
    }
    handleResponse(res, 200, "User fetched successfully", user);
  } catch (error) {
    next(error);
  }
};

export const createUser = async(req, res, next) => {
    try {
        // const { name, email } = req.body;
        const newUser = await userModel.createUser(req.body);
        if(!newUser) {
            const error = new Error("Something went wrong");
            error.statusCode = 400;
            throw error;
        }
        handleResponse(res, 201, "User created successfully", newUser);
    } catch (error) {
        next(error);
    }
}

export const updateUser = async(req, res, next) => {
    try {
        const updatedUser = await userModel.updateUser(req.params.id,req.body);
        if(!updatedUser) {
            const error = new Error("User not found");
            error.statusCode = 400;
            throw error;
        }
        handleResponse(res, 200, "User updated successfully", updatedUser);
    } catch (error) {
        next(error);
    }
}

export const deleteUser = async (req, res, next) => {
    try {
        const deletedUser = await userModel.deleteUser(req.params.id);
        if(!deletedUser) {
            const error = new Error("User not found");
            error.statusCode = 400;
            throw error;
        }
        handleResponse(res, 200, "User updated successfully", deletedUser);
    } catch (error) {
        next(error);
    }
}
// Users with Role
export const getUserRoleById = async (req, res, next) => {
  try {
    const user = await userModel.getUserRoleById(req.params.id);
    if (!user) {
        const error = new Error("User not found");
        error.statusCode = 404;
        throw error;
    }
    handleResponse(res, 200, "User fetched successfully", user);
  } catch (error) {
    next(error);
  }
};

export const getAllUsersWithRole = async (_req, res, next) => {
  try {
    const users = await userModel.getAllUsersWithRole();
    if (!users) {
        const error = new Error("No Users found");
        error.statusCode = 404;
        throw error;
    }
    handleResponse(res, 200, "User fetched successfully", users);
  } catch (error) {
    next(error);
  }
};