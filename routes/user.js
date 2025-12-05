import express from "express";
import { handleUserSignup, handleUserLogin } from "../controllers/user.js";

const router = express.Router();

// Show signup page (GET)
router.get("/signup", (req, res) => {
  res.render("signup", { error: null });
});

// Handle signup form (POST)
router.post("/signup", handleUserSignup);

// Show login page (GET)
router.get("/login", (req, res) => {
  res.render("login", { error: null });
});

// Handle login form (POST)
router.post("/login", handleUserLogin);

export default router;
