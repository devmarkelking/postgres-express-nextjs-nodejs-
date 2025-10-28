import bcrypt from "bcryptjs";
import { db } from "../config/db.js";


export const register = async (user) => {
    const hashed = await bcrypt.hash(user.password,10);
    const [newUser] = await db("users")
        .insert({...user, password:hashed })
        .returning(["id", "email", "firstname", "lastname", "role_id"]);
    return newUser;
}

export const login = async ({email, password}) => 
    await db("users as u")
        .leftJoin("roles as r", "u.role_id", "r.id")
        .select(
            "u.id",
            "u.firstname",
            "u.lastname",
            "u.username",
            "u.email",
            "u.password", // need this temporarily to compare hash
            "u.is_active",
            "r.name as role_name",
            "r.description as role_description"
        )
        .where({
            "u.email": email,
            "u.password": password,
            "u.is_active": true
        }).first();
