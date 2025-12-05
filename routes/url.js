import express from "express";
import {
  handleGenerateNewShortURL,
  handleGetAnalytics,
} from "../controllers/url.js";

const router = express.Router();

// ✳️ Create a new short URL
router.post("/", handleGenerateNewShortURL);

// 📊 Get analytics for a short URL
router.get("/analytics/:shortId", handleGetAnalytics);

export default router;
