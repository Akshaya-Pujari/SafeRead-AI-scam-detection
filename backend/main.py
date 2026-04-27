from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from pipeline import run_pipeline

# Create the FastAPI app
app = FastAPI(title="SafeRead API")

# CORS — this allows your React frontend (running on a different port)
# to make requests to this backend without being blocked by the browser.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production you'd lock this down, fine for demo
    allow_methods=["*"],
    allow_headers=["*"],
)

# This defines the shape of the request body.
# When the frontend sends a POST request, it must include a "message" field.
class AnalyzeRequest(BaseModel):
    message: str

# Health check route — visit http://localhost:8000/ to confirm server is running
@app.get("/")
def root():
    return {"status": "SafeRead API is running"}

# Main route — this is what the frontend will call
@app.post("/analyze")
def analyze(request: AnalyzeRequest):
    # Don't process empty messages
    if not request.message.strip():
        raise HTTPException(status_code=400, detail="Message cannot be empty.")
    
    # Run the full 3-layer pipeline
    result = run_pipeline(request.message)
    return result