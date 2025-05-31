import React, { createContext, useContext, useState } from "react";

const FeedContext = createContext();

export function FeedProvider({ children }) {
  const [feed, setFeed] = useState([]);
  const [search, setSearch] = useState("");

  // Add new item to feed
  const addToFeed = (item) => setFeed(f => [item, ...f]);

  // Filtered feed by search
  const filteredFeed = feed.filter(item =>
    item.summary.toLowerCase().includes(search.toLowerCase()) ||
    item.url.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <FeedContext.Provider value={{ feed, addToFeed, search, setSearch, filteredFeed }}>
      {children}
    </FeedContext.Provider>
  );
}

export function useFeed() {
  return useContext(FeedContext);
}
