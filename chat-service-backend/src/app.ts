import express from "express";
import cors from "cors";
import { connectDB } from "./config/db";


const app = express();
app.use(cors());
app.use(express.json());
connectDB();

// TO DO: setup routes here
// app.use("/auth", authRoutes);

export default app;
