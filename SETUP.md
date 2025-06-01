# AI News Feed System Setup Guide

## Prerequisites
- Node.js 16+ and npm
- Python 3.8+
- MongoDB
- OpenAI API key

## Backend Setup

1. Create a virtual environment and activate it:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

2. Install dependencies:
```bash
cd backend
pip install -r requirements.txt
```

3. Create a `.env` file in the backend directory with the following content:
```
MONGODB_URL=mongodb://localhost:27017
OPENAI_API_KEY=your_openai_api_key_here
PORT=8000
CORS_ORIGINS=http://localhost:5173
```

4. Start the backend server:
```bash
uvicorn main:app --reload
```

## Frontend Setup

1. Install dependencies:
```bash
cd frontend
npm install
```

2. Start the development server:
```bash
npm run dev
```

## Features
- Modern, responsive UI with Tailwind CSS
- Real-time article summarization using OpenAI
- Category-based article organization
- Clean and intuitive user interface
- Fast and efficient article processing
- Mobile-friendly design

## Tech Stack
- Frontend: React, TypeScript, Tailwind CSS, React Query
- Backend: FastAPI, MongoDB, OpenAI API
- Tools: Vite, ESLint, Prettier

## Development
- Backend API runs on http://localhost:8000
- Frontend development server runs on http://localhost:5173
- API documentation available at http://localhost:8000/docs

## Contributing
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request 