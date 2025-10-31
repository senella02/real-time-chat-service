import express from "express";
import cors from "cors";
import { connectDB } from "./config/db";
import { env } from "./config/env";

const app = express();

// Middleware
app.use(
  cors({
    origin: env.CORS_ORIGIN,
    credentials: true,
  })
);
app.use(express.json());
connectDB();

// TO DO: setup routes here
// app.use("/auth", authRoutes);

export default app;
