import express from "express";
import cors from "cors";
import { execFile } from "child_process";
import path from "path";
import { fileURLToPath } from "url";
import axios from "axios";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());

// Utility: Extract main article text using Playwright script
async function extractArticleText(url) {
  return new Promise((resolve) => {
    execFile("node", ["article_extractor.cjs", url], { cwd: __dirname }, (error, stdout) => {
      if (error) return resolve("Extraction failed or empty output.");
      if (!stdout) return resolve("Extraction failed or empty output.");
      const text = stdout.trim();
      // If the Playwright script returns a lot of text, it's probably a good extraction
      if (text.length > 300) return resolve(text);
      // If the output is suspiciously short, treat as extraction failure
      if (text.startsWith('[ANTI_BOT_PAGE]')) return resolve("This site uses anti-bot protection. Extraction not possible.");
      if (text.startsWith('[EXTRACT_ERROR]')) return resolve("Extraction error occurred.");
      if (text.startsWith('[NO_ARTICLE_TEXT]')) return resolve("Could not extract article text.");
      // If text is too short, treat as extraction failure
      return resolve("Extraction failed or empty output.");
    });
  });
}

// Utility: Summarize text using Ollama local LLM
async function summarizeText(text) {
  if (!text) return "Could not extract article text.";
  if (text.startsWith("This site uses anti-bot protection")) return text;
  if (text.startsWith("Extraction error occurred")) return text;
  if (text.startsWith("Could not extract article text")) return text;
  if (text.startsWith("Extraction failed or empty output")) return text;
  try {
    const prompt = `Summarize the following news article in its original language (if Hebrew, summarize in Hebrew):\n${text.slice(0, 3500)}`;
    const response = await axios.post(
      "http://localhost:11434/api/generate",
      {
        model: "llama3",
        prompt,
        stream: false
      },
      { timeout: 120000 }
    );
    if (response.data && response.data.response) {
      return response.data.response.trim();
    }
    return "Summarization failed: No response from Ollama.";
  } catch (e) {
    return "Summarization failed: " + (e.response?.data?.error || e.message);
  }
}

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// Summarize URL endpoint
app.post("/api/summarize", async (req, res) => {
  const { url } = req.body;
  if (!url) return res.status(400).json({ error: "Missing URL" });
  const articleText = await extractArticleText(url);
  const summary = await summarizeText(articleText);
  res.json({ summary });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
