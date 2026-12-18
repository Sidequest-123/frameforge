import express from "express";
import cors from "cors";
import rateLimit from "express-rate-limit";

const app = express();
const PORT = process.env.PORT || 3000;
const TOKEN = process.env.REPLICATE_API_TOKEN;
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || "https://sidequest-123.github.io";

app.use(cors({ origin: ALLOWED_ORIGIN }));
app.use(express.json({ limit: "6mb" }));
app.use("/api/", rateLimit({ windowMs: 60_000, limit: 10, standardHeaders: true, legacyHeaders: false }));

app.get("/api/health", (_req, res) => res.json({ ok: true, service: "FrameForge API" }));

app.post("/api/generate", async (req, res) => {
  if (!TOKEN) return res.status(503).json({ error: "The server administrator has not configured the video provider token." });
  const { mode, prompt, imageData, aspectRatio } = req.body || {};
  if (typeof prompt !== "string" || !prompt.trim() || prompt.length > 1200) return res.status(400).json({ error: "Enter a prompt of 1–1200 characters." });
  if (!["text", "image"].includes(mode)) return res.status(400).json({ error: "Choose text-to-video or image-to-video." });
  if (mode === "image" && (typeof imageData !== "string" || !/^data:image\/(png|jpeg|webp);base64,/.test(imageData) || imageData.length > 5_600_000)) return res.status(400).json({ error: "Upload a PNG, JPG, or WEBP image smaller than 4 MB." });
  const ratio = ["16:9", "9:16", "1:1"].includes(aspectRatio) ? aspectRatio : "16:9";
  const input = { prompt: prompt.trim(), aspect_ratio: ratio, resolution: "720p", num_frames: 81, frames_per_second: 16, go_fast: true };
  if (mode === "image") input.image = imageData;
  try {
    const response = await fetch("https://api.replicate.com/v1/models/wan-video/wan-2.2-5b-fast/predictions", {
      method: "POST",
      headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" },
      body: JSON.stringify({ input })
    });
    const data = await response.json();
    if (!response.ok) return res.status(response.status).json({ error: data.detail || data.error || "The video provider rejected the request." });
    return res.status(202).json({ id: data.id, status: data.status });
  } catch {
    return res.status(502).json({ error: "Could not contact the video provider. Please try again later." });
  }
});

app.get("/api/status/:id", async (req, res) => {
  if (!TOKEN) return res.status(503).json({ error: "Video provider is not configured on the server." });
  if (!/^[a-zA-Z0-9_-]{5,80}$/.test(req.params.id)) return res.status(400).json({ error: "Invalid generation ID." });
  try {
    const response = await fetch("https://api.replicate.com/v1/predictions/" + encodeURIComponent(req.params.id), { headers: { Authorization: `Bearer ${TOKEN}` } });
    const data = await response.json();
    if (!response.ok) return res.status(response.status).json({ error: data.detail || "Could not retrieve generation status." });
    return res.json({ status: data.status, output: data.output, error: data.error });
  } catch {
    return res.status(502).json({ error: "Could not contact the video provider." });
  }
});

app.listen(PORT, () => console.log(`FrameForge API listening on port ${PORT}`));
