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
      if (error || !stdout) return resolve("Extraction failed or empty output.");
      const text = stdout.trim();
      if (text.startsWith('[ANTI_BOT_PAGE]')) return resolve("This site uses anti-bot protection. Extraction not possible.");
      if (text.startsWith('[EXTRACT_ERROR]')) return resolve("Extraction error occurred.");
      if (text.startsWith('[NO_ARTICLE_TEXT]')) return resolve("Could not extract article text.");
      return resolve(text);
    });
  });
}

// Utility: Summarize text using OpenAI API
async function summarizeText(text) {
  if (!text) return "Could not extract article text.";
  if (text.startsWith("This site uses anti-bot protection")) return text;
  if (text.startsWith("Extraction error occurred")) return text;
  if (text.startsWith("Could not extract article text")) return text;
  // Use OpenAI GPT-3.5/4 API for summarization
  try {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) return "Summarization unavailable: OpenAI API key not set.";
    const prompt = `סכם בקצרה את הכתבה הבאה בעברית: ${text.slice(0, 3500)}`;
    const response = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-3.5-turbo",
        messages: [
          { role: "system", content: "אתה מסכם כתבות חדשות בעברית" },
          { role: "user", content: prompt }
        ],
        max_tokens: 250,
        temperature: 0.5
      },
      {
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json"
        }
      }
    );
    return response.data.choices[0].message.content.trim();
  } catch (e) {
    return "Summarization failed: " + (e.response?.data?.error?.message || e.message);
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
