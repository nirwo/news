import React, { useState } from "react";
import { Container, Typography, Box, Button, CssBaseline, Paper, CircularProgress } from "@mui/material";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { FeedProvider, useFeed } from "./FeedContext";
import NewsTicker from "./NewsTicker";
import FeedList from "./FeedList";
import SearchBar from "./SearchBar";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#1976d2" },
    background: { default: "#f4f6fa" },
  },
  typography: {
    fontFamily: 'Segoe UI, Arial, sans-serif',
    h4: { fontWeight: 700 },
  },
});

function MainApp() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const { addToFeed } = useFeed();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!url) return;
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4000/api/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url })
      });
      const data = await res.json();
      addToFeed({ url, summary: data.summary });
      setUrl("");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <NewsTicker />
      <Container maxWidth="md" sx={{ mt: 6, mb: 6 }}>
        <Paper elevation={4} sx={{ p: 4, borderRadius: 3 }}>
          <Typography variant="h4" gutterBottom align="center" color="primary.main">
            AI News Feed
          </Typography>
          <Typography variant="subtitle1" align="center" color="text.secondary" sx={{ mb: 3 }}>
            Paste any news article URL. Get instant AI-powered summaries, live ticker, search, and a beautiful feed.
          </Typography>
          <Box component="form" onSubmit={handleSubmit} sx={{ display: "flex", gap: 2, mb: 3 }}>
            <input
              type="url"
              placeholder="Paste news/article URL"
              value={url}
              onChange={e => setUrl(e.target.value)}
              style={{ flex: 1, padding: 12, borderRadius: 8, border: "1px solid #bbb", fontSize: 16 }}
              required
              disabled={loading}
            />
            <Button type="submit" variant="contained" size="large" disabled={loading || !url} sx={{ minWidth: 120 }}>
              {loading ? <CircularProgress size={24} color="inherit" /> : "Summarize"}
            </Button>
          </Box>
          <SearchBar />
          <FeedList />
        </Paper>
      </Container>
      <Box sx={{ textAlign: "center", color: "#888", fontSize: 14, pb: 2 }}>
        &copy; {new Date().getFullYear()} AI News Feed &mdash; Built with React, Material UI, Ollama LLM
      </Box>
    </ThemeProvider>
  );
}

export default function App() {
  return (
    <FeedProvider>
      <MainApp />
    </FeedProvider>
  );
}
