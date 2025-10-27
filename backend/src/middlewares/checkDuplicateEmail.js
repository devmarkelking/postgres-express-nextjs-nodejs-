import { db } from "../config/db.js";

export async function checkDuplicateEmail(req, res, next) {
    try {
        const { email } = req.body;
        const existing = await db("users").where({ email }).first();
        if (existing) {
          return res.status(409).json({ message: "Email already exists" });
        }
        next();
    } catch (error) {
        next(error);
    }
}