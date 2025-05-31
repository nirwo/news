import React from "react";
import { useFeed } from "./FeedContext";
import { Box, Typography } from "@mui/material";

export default function NewsTicker() {
  const { feed } = useFeed();
  if (!feed.length) return null;
  // Show the latest 3 headlines in ticker
  return (
    <Box sx={{ width: "100%", bgcolor: "#212121", color: "#fff", py: 1, px: 2, overflow: "hidden", whiteSpace: "nowrap" }}>
      <Typography variant="body2" component="div" sx={{ animation: "ticker 30s linear infinite" }}>
        {feed.slice(0, 3).map((item, idx) => (
          <span key={idx} style={{ marginRight: 32 }}>
            {item.summary.length > 80 ? item.summary.slice(0, 80) + "..." : item.summary}
          </span>
        ))}
      </Typography>
      <style>{`
        @keyframes ticker {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
      `}</style>
    </Box>
  );
}
