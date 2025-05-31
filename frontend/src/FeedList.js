import React from "react";
import { useFeed } from "./FeedContext";
import { List, ListItem, ListItemText, Box, Typography, Divider } from "@mui/material";

export default function FeedList() {
  const { filteredFeed } = useFeed();
  if (!filteredFeed.length) return <Typography color="text.secondary">No articles yet.</Typography>;
  return (
    <List sx={{ width: "100%", bgcolor: "background.paper", borderRadius: 2, boxShadow: 1 }}>
      {filteredFeed.map((item, idx) => (
        <React.Fragment key={idx}>
          <ListItem alignItems="flex-start" sx={{ flexDirection: "column", alignItems: "flex-start" }}>
            <Box sx={{ mb: 1 }}>
              <a href={item.url} target="_blank" rel="noopener noreferrer" style={{ fontWeight: 600, color: "#1976d2", wordBreak: "break-all" }}>{item.url}</a>
            </Box>
            <Typography variant="body1" sx={{ whiteSpace: "pre-line", wordBreak: "break-word" }}>{item.summary}</Typography>
          </ListItem>
          {idx !== filteredFeed.length - 1 && <Divider component="li" />}
        </React.Fragment>
      ))}
    </List>
  );
}
