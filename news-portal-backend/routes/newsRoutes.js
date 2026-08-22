import express from "express";
import {
  getTopNews,
  getAllNews,
  getMyNews,
  getNewsById,
  createNews,
  updateNews,
  deleteNews,
} from "../controllers/newsController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

// Static routes MUST come before "/:id" so they aren't treated as ids
router.get("/top", getTopNews);
router.get("/my", protect, getMyNews);

router.route("/").get(getAllNews).post(protect, createNews);

router
  .route("/:id")
  .get(getNewsById)
  .put(protect, updateNews)
  .delete(protect, deleteNews);

export default router;
