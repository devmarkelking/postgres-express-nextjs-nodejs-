import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import { db } from "./config/db.js";
import { errorHandlers } from "./middlewares/errorHandler.js";
import authRoutes from "./routes/authRoutes.js";
import roleRoutes from "./routes/roleRoutes.js";
import userRoutes from "./routes/userRoutes.js";

dotenv.config();

const app = express();
const port = process.env.port || 5001;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api", userRoutes);
app.use("/api", roleRoutes);

app.use(errorHandlers);

// Test Postgres Connection
app.get("/", async(_req, res) => {
    const result = await db.raw("SELECT current_database()");
    res.send(`Database name is :  ${result.rows[0].current_database}`)
});

// Server running
app.listen(port,() => {
    console.log(`Server is running in localhost ${port}`);
});