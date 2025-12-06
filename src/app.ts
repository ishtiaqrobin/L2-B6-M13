import express, { NextFunction, Request, Response } from "express";
import config from "./config";
import initDB, { pool } from "./config/db";
import logger from "./middleware/logger";
import { userRoutes } from "./modules/user/user.routes";
import { todoRoutes } from "./modules/todo/todo.routes";
import { authRoutes } from "./modules/auth/auth.routes";

const app = express();

// Middleware to parse JSON bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Initialize the database
initDB();

app.get("/", logger, (req: Request, res: Response) => {
  res.send("Hello Next Level Developer!");
});

//* User Routes
app.use("/users", userRoutes);

//* Todo Routes
app.use("/todos", todoRoutes);

//* Auth Routes
app.use("/auth", authRoutes);

// Route not found
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
    path: req.path,
  });
});

export default app;
