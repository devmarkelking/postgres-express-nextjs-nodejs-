import { db } from "../config/db.js";

export async function checkRoleExists(req, res, next) {
    try {
        const { role_id } = req.body;
        const role  = await db("roles").where("id",role_id).first();
        if (!role ) {
          return res.status(400).json({ message: "Invalid role_id" });
        }
        next();
    } catch (error) {
        next(error);
    }
}