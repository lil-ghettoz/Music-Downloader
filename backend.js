// backend.js
import express from "express";
import fetch from "node-fetch";
import cors from "cors";
import ytdl from "ytdl-core";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const YOUTUBE_API_KEY = process.env.YOUTUBE_API_KEY;

// Search YouTube videos
app.get("/search", async (req, res) => {
  try {
    const query = req.query.q;
    const response = await fetch(
      `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${encodeURIComponent(
        query
      )}&type=video&maxResults=5&key=${YOUTUBE_API_KEY}`
    );

    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error("Error in /search:", err);
    res.status(500).json({ error: "Failed to fetch YouTube data" });
  }
});

// Stream audio
app.get("/stream/:videoId", async (req, res) => {
  try {
    const videoId = req.params.videoId;
    const url = `https://www.youtube.com/watch?v=${videoId}`;

    res.setHeader("Content-Type", "audio/mp3");

    ytdl(url, { filter: "audioonly", quality: "highestaudio" }).pipe(res);
  } catch (err) {
    console.error("Stream error:", err);
    res.status(500).send("Error streaming audio");
  }
});

const PORT = 3000;
app.listen(PORT, () =>
  console.log(`✅ Server running on http://localhost:${PORT}`)
);
