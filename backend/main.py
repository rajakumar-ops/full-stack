from fastapi import FastAPI, HTTPException, status
from pydantic import BaseModel
from typing import List

app = FastAPI(title="Book Management API")

class Book(BaseModel):
    id: int
    title: str
    author: str
    available: bool = True


@app.get("/api/v1/books")
def get_all_books():
    return [
    Book(id=1, title="The Hobbit", author="J.R.R. Tolkien", available=True)
   
]