import { Router } from "express";
import {
  deletePage,
  getPublishedPage,
  listAdminPages,
  savePage,
} from "../controllers/pagesController.js";
import { requireAdmin } from "../middleware/auth.js";

const router = Router();
const wrap = (handler) => (req, res, next) =>
  Promise.resolve(handler(req, res, next)).catch(next);
router.get("/", wrap(getPublishedPage));
router.get("/admin", requireAdmin, wrap(listAdminPages));
router.put("/admin", requireAdmin, wrap(savePage));
router.delete("/admin/:id", requireAdmin, wrap(deletePage));
export default router;
