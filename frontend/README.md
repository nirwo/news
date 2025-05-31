# AI News Feed Frontend

A beautiful, modern, and responsive React + Material UI app for your AI-powered news feed system.

## Features
- Paste any news/article URL to get instant AI-powered summaries
- Live ticker showing latest headlines
- Search and filter your feed
- Clean, responsive, cross-device design
- Built with React, Material UI, and supports local LLM (Ollama) or OpenAI backend

## Structure
- `src/App.js` — Main app shell, theme, and layout
- `src/FeedContext.js` — Context for feed state, search, add, filter
- `src/NewsTicker.js` — Animated ticker for latest news
- `src/FeedList.js` — Feed UI with summaries and links
- `src/SearchBar.js` — Search/filter bar
- `src/theme.js` — Custom Material UI theme

## Usage
- Start backend first (Ollama or OpenAI summarizer)
- Run frontend with `npm start`
- Paste a news/article URL and enjoy!
