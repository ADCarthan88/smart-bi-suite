from contextlib import asynccontextmanager
from fastapi import FastAPI, Depends, HTTPException, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.trustedhost import TrustedHostMiddleware
from fastapi.middleware.gzip import GZipMiddleware
from pydantic import BaseModel
import uvicorn
import asyncio
import logging
import os
from typing import Dict, Any
import secrets
import time
from datetime import datetime, timezone

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Pydantic models
class LoginRequest(BaseModel):
    username: str
    password: str

class MetricsResponse(BaseModel):
    revenue: float
    users: int
    orders: int
    growth: float
    timestamp: str

class HealthResponse(BaseModel):
    status: str
    version: str
    timestamp: str

# Simple in-memory storage (use proper database in production)
users_db = {
    "admin": {
        "username": "admin",
        "password": "SecurePass2024!",  # In production, use hashed passwords
        "role": "admin"
    }
}

current_metrics = {
    "revenue": 125000.0,
    "users": 8543,
    "orders": 1247,
    "growth": 12.5
}

@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info("🚀 Smart BI Suite Backend Starting...")
    # Start background tasks
    asyncio.create_task(update_metrics())
    yield
    logger.info("🛑 Smart BI Suite Backend Shutting Down...")

app = FastAPI(
    title="Smart BI Suite API",
    description="Next-Gen Enterprise BI Platform",
    version="2.0.0",
    lifespan=lifespan,
    docs_url="/docs",
    redoc_url="/redoc"
)

# Middleware
app.add_middleware(GZipMiddleware, minimum_size=1000)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "https://localhost:3000"],
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allow_headers=["*"],
)

async def update_metrics():
    """Background task to update metrics"""
    global current_metrics
    while True:
        try:
            # Simulate real-time data updates
            current_metrics["revenue"] += float(secrets.randbelow(1000) + 100)
            current_metrics["users"] += secrets.randbelow(10) + 1
            current_metrics["orders"] += secrets.randbelow(5) + 1
            current_metrics["growth"] = 12.5 + (secrets.randbelow(500) / 100.0)
            
            logger.info(f"Metrics updated: Revenue ${current_metrics['revenue']:,.0f}")
            await asyncio.sleep(5)  # Update every 5 seconds
        except Exception as e:
            logger.error(f"Error updating metrics: {e}")
            await asyncio.sleep(10)

@app.get("/", response_model=Dict[str, str])
async def root():
    return {
        "message": "Smart BI Suite API", 
        "status": "running",
        "version": "2.0.0"
    }

@app.get("/health", response_model=HealthResponse)
async def health_check():
    return HealthResponse(
        status="healthy",
        version="2.0.0",
        timestamp=datetime.now(timezone.utc).isoformat()
    )

@app.post("/auth/login")
async def login(request: LoginRequest):
    user = users_db.get(request.username)
    if not user or user["password"] != request.password:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    # In production, generate proper JWT token
    token = f"mock_token_{request.username}_{int(time.time())}"
    
    return {
        "access_token": token,
        "token_type": "bearer",
        "expires_in": 86400,
        "user": {
            "username": user["username"],
            "role": user["role"]
        }
    }

@app.get("/api/metrics", response_model=MetricsResponse)
async def get_metrics():
    return MetricsResponse(
        **current_metrics,
        timestamp=datetime.now(timezone.utc).isoformat()
    )

@app.get("/api/analytics/revenue")
async def get_revenue_data():
    months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    return [
        {
            "month": month,
            "revenue": secrets.randbelow(50000) + 30000,
            "orders": secrets.randbelow(1000) + 500,
            "users": secrets.randbelow(5000) + 2000
        }
        for month in months
    ]

@app.get("/api/activity")
async def get_recent_activity():
    activities = []
    for i in range(10):
        activities.append({
            "id": 1000 + i,
            "type": "order",
            "amount": secrets.randbelow(500) + 100,
            "timestamp": datetime.now(timezone.utc).isoformat(),
            "status": "completed"
        })
    return activities

if __name__ == "__main__":
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
        log_level="info"
    )