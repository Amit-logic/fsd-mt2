import { Router } from "express";
import * as c from "../controllers/item.controller.js";
const r = Router();
r.route("/").post(c.createItem).get(c.getItems);
r.route("/:id").get(c.getItem).put(c.updateItem).delete(c.deleteItem);
export default r;