import React from "react";
import { Container, Typography, Box, TextField, Button, List, ListItem, ListItemText } from "@mui/material";

function App() {
  const [url, setUrl] = React.useState("");
  const [feed, setFeed] = React.useState([]);
  const [loading, setLoading] = React.useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!url) return;
    setLoading(true);
    const res = await fetch("http://localhost:4000/api/summarize", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url })
    });
    const data = await res.json();
    setFeed([{ url, summary: data.summary }, ...feed]);
    setUrl("");
    setLoading(false);
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>AI News Feed</Typography>
      <Box component="form" onSubmit={handleSubmit} sx={{ display: "flex", gap: 2, mb: 4 }}>
        <TextField
          label="Paste news/article URL"
          variant="outlined"
          value={url}
          onChange={e => setUrl(e.target.value)}
          fullWidth
        />
        <Button type="submit" variant="contained" disabled={loading || !url}>Summarize</Button>
      </Box>
      <List>
        {feed.map((item, idx) => (
          <ListItem key={idx} alignItems="flex-start">
            <ListItemText
              primary={<a href={item.url} target="_blank" rel="noopener noreferrer">{item.url}</a>}
              secondary={item.summary}
            />
          </ListItem>
        ))}
      </List>
    </Container>
  );
}

export default App;
