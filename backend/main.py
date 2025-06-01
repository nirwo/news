from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordBearer
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, HttpUrl
from typing import List, Optional
import os
from dotenv import load_dotenv
import openai
from newspaper import Article
import asyncio
from datetime import datetime

# Load environment variables
load_dotenv()

app = FastAPI(
    title="AI News Feed API",
    description="A modern AI-powered news feed system",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, replace with specific origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# MongoDB connection
client = AsyncIOMotorClient(os.getenv("MONGODB_URL", "mongodb://localhost:27017"))
db = client.news_feed

# OpenAI setup
openai.api_key = os.getenv("OPENAI_API_KEY")

# Models
class ArticleBase(BaseModel):
    url: HttpUrl
    title: Optional[str] = None
    summary: Optional[str] = None
    category: Optional[str] = None
    sentiment: Optional[float] = None

class ArticleCreate(ArticleBase):
    pass

class ArticleResponse(ArticleBase):
    id: str
    created_at: datetime
    updated_at: datetime

# Dependency
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")

async def get_current_user(token: str = Depends(oauth2_scheme)):
    # Implement user authentication
    return {"username": "test_user"}  # Placeholder

@app.post("/articles/", response_model=ArticleResponse)
async def create_article(article: ArticleCreate, current_user: dict = Depends(get_current_user)):
    try:
        # Fetch and parse article
        news_article = Article(str(article.url))
        news_article.download()
        news_article.parse()
        
        # Generate AI summary
        response = await openai.ChatCompletion.acreate(
            model="gpt-4",
            messages=[
                {"role": "system", "content": "You are a helpful assistant that summarizes news articles."},
                {"role": "user", "content": f"Summarize this article in 3-4 sentences: {news_article.text}"}
            ]
        )
        
        summary = response.choices[0].message.content
        
        # Create article document
        article_doc = {
            "url": str(article.url),
            "title": news_article.title,
            "summary": summary,
            "category": article.category,
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        }
        
        result = await db.articles.insert_one(article_doc)
        article_doc["id"] = str(result.inserted_id)
        
        return ArticleResponse(**article_doc)
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/articles/", response_model=List[ArticleResponse])
async def get_articles(skip: int = 0, limit: int = 10):
    articles = await db.articles.find().skip(skip).limit(limit).to_list(length=limit)
    return [ArticleResponse(**{**article, "id": str(article["_id"])}) for article in articles]

@app.get("/articles/{article_id}", response_model=ArticleResponse)
async def get_article(article_id: str):
    article = await db.articles.find_one({"_id": article_id})
    if article is None:
        raise HTTPException(status_code=404, detail="Article not found")
    return ArticleResponse(**{**article, "id": str(article["_id"])})

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000) 