# AI News Feed System

## Vision
A cross-platform, AI-powered news feed that helps users discover, summarize, and track the latest stories in tech, stocks, crypto, and more. Users can paste any article URL, and the system will fetch, summarize, and highlight the most relevant stories based on their interests. The feed is live-updating, searchable, and easy to navigate, with a clean, modern interface.

## Features
- Paste a URL to summarize and add stories to your feed
- Personalized, multi-topic feeds (tech, stocks, crypto, etc.)
- Live updates and ticker-style highlights
- Searchable and filterable
- Responsive, modern UI (web/mobile/tablet)
- Works as a PWA (installable)

## Tech Stack
- **Frontend:** React (Material UI or Tailwind CSS), PWA
- **Backend:** FastAPI or Node.js (Express)
- **AI Summarization:** OpenAI/HuggingFace
- **Database:** MongoDB/PostgreSQL
- **Live Updates:** WebSockets/SSE
- **Scraping:** Newspaper3k, BeautifulSoup, Playwright

## Project Structure
- `/frontend` – React app (UI, PWA)
- `/backend` – API, summarization, scraping, feed management
- `/docs` – Documentation

## Next Steps
1. Scaffold backend and frontend
2. Implement URL input and feed UI
3. Build backend endpoints for summarization/feed
4. Integrate summarization model
5. Add live update/ticker functionality
6. Polish UI/UX
