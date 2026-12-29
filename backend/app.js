import express from "express";
import cors from "cors";
import path from "node:path";
import { fileURLToPath } from "node:url";
import mongoose from "mongoose";
import Item from "./models/Item.js";
import itemRoutes from "./routes/item.routes.js";
import dashboardRoutes from "./routes/dashboard.routes.js";

const app = express();

// Middleware
app.use(cors(process.env.CLIENT_ORIGIN ? { origin: process.env.CLIENT_ORIGIN } : {}));
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok", database: mongoose.connection.readyState === 1 ? "connected" : "disconnected" });
});
app.get("/ready", async (req, res) => {
  if (mongoose.connection.readyState !== 1) return res.status(503).json({ ready: false });
  try {
    await Item.findOne().select("_id").maxTimeMS(3000).lean();
    return res.json({ ready: true });
  } catch {
    return res.status(503).json({ ready: false });
  }
});
app.use("/api", (req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({ message: "Database unavailable. Please try again later." });
  }
  next();
});
app.use("/api/items", itemRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api", (req, res) => res.status(404).json({ message: "Endpoint not found" }));

const frontend = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../frontend/dist");
app.use(express.static(frontend));
app.get("*", (req, res) => res.sendFile(path.join(frontend, "index.html")));

export default app;
