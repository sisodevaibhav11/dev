import { nanoid } from "nanoid";
import URL from "../models/url.js";

export async function handleGenerateNewShortURL(req, res) {
  try {
    const { url } = req.body;

    if (!url) {
      return res.status(400).json({ error: "URL is required" });
    }

    const shortId = nanoid(8);

    await URL.create({
      shortId,
      redirectURL: url,
      visitHistory: [],
      createdBy: req.user ? req.user._id : null,
    });

    // If request expects HTML, render EJS page; otherwise respond with JSON
    if (req.headers.accept && req.headers.accept.includes("text/html")) {
      return res.render("home", { id: shortId, urls: [] });
    } else {
      return res.json({ id: shortId });
    }
  } catch (err) {
    console.error("Error creating short URL:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}

export async function handleGetAnalytics(req, res) {
  try {
    const { shortId } = req.params;
    const result = await URL.findOne({ shortId });

    if (!result) {
      return res.status(404).json({ error: "Short URL not found" });
    }

    return res.json({
      totalClicks: result.visitHistory.length,
      analytics: result.visitHistory,
    });
  } catch (err) {
    console.error("Error fetching analytics:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}
