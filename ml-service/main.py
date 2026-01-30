"""
Circular Economy Marketplace - ML Recommendation Service
FastAPI-based microservice for recommendations, pricing, and demand forecasting
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import numpy as np
import os
from dotenv import load_dotenv

from services.recommendation import RecommendationService
from services.pricing import PricingService
from services.demand import DemandService

load_dotenv()

app = FastAPI(
    title="Circular Economy ML Service",
    description="ML-powered recommendations, pricing, and demand forecasting",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize services
recommendation_service = RecommendationService()
pricing_service = PricingService()
demand_service = DemandService()


# Request/Response Models
class Location(BaseModel):
    lat: float
    lng: float


class RecommendationRequest(BaseModel):
    user_id: Optional[str] = None
    location: Optional[Location] = None
    categories: Optional[List[str]] = None
    limit: int = 10


class RecommendationResponse(BaseModel):
    listing_id: str
    match_score: float
    reason: str


class PricingRequest(BaseModel):
    category: str
    quantity: float
    quality: str
    location: Optional[Location] = None


class PricingResponse(BaseModel):
    suggested_price: float
    min_price: float
    max_price: float
    confidence: float
    market_trend: str


class DemandRequest(BaseModel):
    category: str
    location: Optional[Location] = None
    days_ahead: int = 30


class DemandResponse(BaseModel):
    category: str
    forecast: List[dict]
    trend: str
    confidence: float


class ImpactRequest(BaseModel):
    material_type: str
    quantity: float
    unit: str


class ImpactResponse(BaseModel):
    co2_saved_kg: float
    water_saved_liters: float
    landfill_diverted_kg: float
    equivalent_trees: float


# Health Check
@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "version": "1.0.0",
        "services": {
            "recommendation": "active",
            "pricing": "active",
            "demand": "active"
        }
    }


# Recommendation Endpoints
@app.post("/recommendations", response_model=List[RecommendationResponse])
async def get_recommendations(request: RecommendationRequest):
    """Get personalized listing recommendations"""
    try:
        recommendations = recommendation_service.get_recommendations(
            user_id=request.user_id,
            location=request.location.dict() if request.location else None,
            categories=request.categories,
            limit=request.limit
        )
        return recommendations
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/recommendations/similar/{listing_id}")
async def get_similar_listings(listing_id: str, limit: int = 5):
    """Get similar listings based on a specific listing"""
    try:
        similar = recommendation_service.get_similar_listings(
            listing_id=listing_id,
            limit=limit
        )
        return similar
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# Pricing Endpoints
@app.post("/pricing", response_model=PricingResponse)
async def get_pricing_suggestion(request: PricingRequest):
    """Get dynamic pricing suggestion for a listing"""
    try:
        pricing = pricing_service.get_price_suggestion(
            category=request.category,
            quantity=request.quantity,
            quality=request.quality,
            location=request.location.dict() if request.location else None
        )
        return pricing
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/pricing/trends/{category}")
async def get_price_trends(category: str, days: int = 30):
    """Get historical price trends for a category"""
    try:
        trends = pricing_service.get_price_trends(
            category=category,
            days=days
        )
        return trends
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# Demand Forecasting Endpoints
@app.post("/demand-forecast", response_model=DemandResponse)
async def get_demand_forecast(request: DemandRequest):
    """Get demand forecast for a material category"""
    try:
        forecast = demand_service.forecast_demand(
            category=request.category,
            location=request.location.dict() if request.location else None,
            days_ahead=request.days_ahead
        )
        return forecast
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/demand/hotspots")
async def get_demand_hotspots(category: Optional[str] = None):
    """Get geographic demand hotspots"""
    try:
        hotspots = demand_service.get_demand_hotspots(category=category)
        return hotspots
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# Impact Calculation Endpoints
@app.post("/impact", response_model=ImpactResponse)
async def calculate_impact(request: ImpactRequest):
    """Calculate environmental impact of recycling/reusing materials"""
    # Environmental impact factors (simplified)
    impact_factors = {
        "plastic": {"co2": 2.5, "water": 50, "landfill": 1.0},
        "paper": {"co2": 1.1, "water": 30, "landfill": 0.8},
        "metal": {"co2": 4.0, "water": 100, "landfill": 1.2},
        "glass": {"co2": 0.5, "water": 20, "landfill": 1.0},
        "textile": {"co2": 3.0, "water": 200, "landfill": 0.9},
        "electronics": {"co2": 5.0, "water": 150, "landfill": 1.5},
        "organic": {"co2": 0.8, "water": 10, "landfill": 0.5},
    }
    
    # Normalize quantity to kg
    quantity_kg = request.quantity
    if request.unit == "g":
        quantity_kg = request.quantity / 1000
    elif request.unit == "ton":
        quantity_kg = request.quantity * 1000
    
    # Get factors for material type
    factors = impact_factors.get(
        request.material_type.lower(),
        {"co2": 1.0, "water": 30, "landfill": 0.7}  # default
    )
    
    return ImpactResponse(
        co2_saved_kg=round(quantity_kg * factors["co2"], 2),
        water_saved_liters=round(quantity_kg * factors["water"], 2),
        landfill_diverted_kg=round(quantity_kg * factors["landfill"], 2),
        equivalent_trees=round(quantity_kg * factors["co2"] / 22, 2)  # ~22kg CO2 per tree/year
    )


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)
