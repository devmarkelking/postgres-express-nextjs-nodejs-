import { db } from "../config/db.js";

export const getUserById = (id) => db("users").where({ id }).first();

export const createUser = (user) => db("users").insert(user).returning("*");

export const updateUser = (id, data) => db("users").where({ id }).update(data).returning("*");

export const deleteUser = (id) => db("users").where({ id }).del();

export const findByEmail = (email) => db("users").where({email}).first();

// user with role
export const getUserRoleById = (id) => 
    db("users as u")
        .leftJoin("roles as r", "u.role_id", "r.id")
        .select(
            "u.id",
            "u.firstname",
            "u.lastname",
            "u.username",
            "u.email",
            "u.is_active",
            "r.name as role_name",
            "r.description as role_description"
        )
        .where("u.id",id)
        .first();
export const getAllUsersWithRole = () => 
     db("users as u")
        .leftJoin("roles as r", "u.role_id", "r.id")
        .select(
            "u.id",
            "u.firstname",
            "u.lastname",
            "u.username",
            "u.email",
            "u.is_active",
            "r.name as role_name",
            "r.description as role_description"
        ).first();