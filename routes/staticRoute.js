import express from "express";
import URL from "../models/url.js";

const router = express.Router();

// 🏠 Home Page (Protected)
router.get("/", async (req, res) => {
  try {
    if (!req.user) return res.redirect("/login");

    const allUrls = await URL.find({ createdBy: req.user._id });

    return res.render("home", {
      urls: allUrls,
    });
  } catch (err) {
    console.error("Error loading home page:", err);
    return res.status(500).render("error", { message: "Internal Server Error" });
  }
});

// 📝 Signup Page
router.get("/signup", (req, res) => {
  return res.render("signup");
});

// 🔐 Login Page
router.get("/login", (req, res) => {
  return res.render("login");
});

export default router;
