import express from "express";
import path from "path";
import cookieParser from "cookie-parser";
import { fileURLToPath } from "url";

import { connectToMongoDB } from "./connect.js";
import URL from "./models/url.js";
import { restrictToLoggedinUserOnly, checkAuth } from "./middlewares/auth.js";

import urlRoute from "./routes/url.js";
import staticRoute from "./routes/staticRoute.js";
import userRoute from "./routes/user.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 8001;

// View Engine
app.set("view engine", "ejs");
app.set("views", path.resolve(__dirname, "./views"));

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

// Routes
app.use("/url", restrictToLoggedinUserOnly, urlRoute);
app.use("/", checkAuth, staticRoute);
app.use("/user", userRoute);

// Home page (Server-Side Rendered)
app.get("/", async (req, res) => {
  try {
    const allUrls = await URL.find({});
    res.render("home", { urls: allUrls, id: null });
  } catch (error) {
    console.error(error);
    res.status(500).send("Internal Server Error");
  }
});

// Redirect short URL
app.get("/url/:shortId", async (req, res) => {
  const { shortId } = req.params;

  try {
    const entry = await URL.findOneAndUpdate(
      { shortId },
      { $push: { visitHistory: { timestamp: Date.now() } } },
      { new: true }
    );

    if (!entry) {
      return res.status(404).send("Short URL not found");
    }

    res.redirect(entry.redirectURL);
  } catch (error) {
    console.error(error);
    res.status(500).send("Internal Server Error");
  }
});

// Connect to MongoDB then start server
connectToMongoDB("mongodb://127.0.0.1:27017/short-url")
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(PORT, () => console.log(`Server started at port: ${PORT}`));
  })
  .catch((err) => {
    console.error("❌ Failed to connect to MongoDB:", err.message);
  });
