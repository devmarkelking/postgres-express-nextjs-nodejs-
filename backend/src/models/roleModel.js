import { db } from "../config/db.js";

export const getAllRoles = () => db("roles").select("*");

export const getRoleById = (id) => db("roles").where({ id }).first();

export const createRole = (user) => db("roles").insert(user).returning("*");

export const updateRole = (id, data) => db("roles").where({ id }).update(data).returning("*");

export const deleteRole = (id) => db("roles").where({ id }).del();