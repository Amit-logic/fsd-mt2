import { Router } from "express";
import { getStats } from "../controllers/dashboard.controller.js";
export default Router().get("/", getStats);