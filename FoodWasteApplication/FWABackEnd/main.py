from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes import food

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(food.router)

@app.get("/")
def home():
    return {"message": "Food Waste Application Backend"}