import React from "react";
import { useFeed } from "./FeedContext";
import { TextField, InputAdornment } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

export default function SearchBar() {
  const { search, setSearch } = useFeed();
  return (
    <TextField
      value={search}
      onChange={e => setSearch(e.target.value)}
      placeholder="Search articles or summaries"
      size="small"
      fullWidth
      sx={{ mb: 2 }}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <SearchIcon />
          </InputAdornment>
        )
      }}
    />
  );
}
