from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
# 👇 FIX: Add this import line right here
from pydantic import BaseModel 

app = FastAPI(title="Book Management API")

origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Book(BaseModel):
    id: int
    title: str
    author: str
    available: bool = True

@app.get("/")
def root():
    return {"status": "ok"}

@app.get("/api/v1/books")
def get_all_books():
    return [
        Book(id=1, title="The Hobbit", author="J.R.R. Tolkien", available=True)
    ]