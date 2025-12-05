import { getUser } from "../service/auth.js";

export async function restrictToLoggedinUserOnly(req, res, next) {
  try {
    const token = req.cookies?.uid;

    if (!token) {
      return res.redirect("/user/login");
    }

    const user = getUser(token);

    if (!user) {
      return res.redirect("/user/login");
    }

    req.user = user;
    next();
  } catch (err) {
    console.error("Error in restrictToLoggedinUserOnly:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}

export async function checkAuth(req, res, next) {
  try {
    const token = req.cookies?.uid;
    const user = getUser(token);
    req.user = user;
    next();
  } catch (err) {
    console.error("Error in checkAuth:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}
