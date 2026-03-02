import express from "express";
import cors from "cors";
import roleRoutes from "./routes/role.routes";
import userRoutes from "./routes/user.routes";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/roles", roleRoutes);
app.use("/api/users", userRoutes);

// Health check
app.get("/", (_req, res) => {
    res.json({ message: "NNPTUD API is running!" });
});

export default app;
