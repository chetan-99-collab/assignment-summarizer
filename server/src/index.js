import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { summarizeText } from "./llm.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// ✅ Summarize route
app.post("/api/summarize", async (req, res) => {
  console.log("REQUEST RECEIVED");

  const text = req.body?.text?.trim();

  if (!text) {
    return res.status(400).json({ error: "Input text is required." });
  }

  try {
    const result = await summarizeText(text);
    res.json(result);
  } catch (error) {
    console.error("FULL ERROR:", error);
    res.status(500).json({ error: "Failed to summarize text." });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});