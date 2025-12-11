from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import requests
import os

app = FastAPI()

origins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,      # allow specific origins
    allow_credentials=True,
    allow_methods=["*"],        # allow all HTTP methods
    allow_headers=["*"],        # allow all headers
)


@app.get("/api/news")
def get_news(page : int = 1, category: str = "world", page_size: int = 30, language: str = "en"):
    url_every = f"https://newsapi.org/v2/everything?q={category}&language={language}&page={page}&pagesize={page_size}&apiKey=e52081067be2499597107d8dc92af77b"    
    response = requests.get(url_every)
    return response.json()




