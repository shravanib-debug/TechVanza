"""
Demand Service
Time-series demand forecasting for waste materials
"""

import numpy as np
from typing import Dict, Optional, List
from datetime import datetime, timedelta
import random


class DemandService:
    """Service for demand forecasting and analysis"""
    
    def __init__(self):
        # Historical demand baselines (units per day)
        self.baselines = {
            "plastic": 500,
            "paper": 300,
            "metal": 150,
            "glass": 100,
            "textile": 200,
            "electronics": 50,
            "organic": 400,
            "construction": 250,
            "automotive": 30,
        }
    
    def _generate_forecast(
        self,
        baseline: float,
        days_ahead: int
    ) -> List[Dict]:
        """Generate time-series forecast"""
        forecasts = []
        current_date = datetime.now()
        
        for i in range(days_ahead):
            date = current_date + timedelta(days=i + 1)
            
            # Weekly seasonality
            day_of_week = date.weekday()
            weekly_factor = 1.0 + 0.2 * np.sin(day_of_week * np.pi / 3.5)
            
            # Trend component
            trend = 1.0 + 0.001 * i  # Slight upward trend
            
            # Random noise
            noise = random.uniform(0.9, 1.1)
            
            demand = baseline * weekly_factor * trend * noise
            
            # Confidence interval
            lower = demand * 0.85
            upper = demand * 1.15
            
            forecasts.append({
                "date": date.strftime("%Y-%m-%d"),
                "predicted_demand": round(demand, 0),
                "lower_bound": round(lower, 0),
                "upper_bound": round(upper, 0)
            })
        
        return forecasts
    
    def _determine_trend(self, forecasts: List[Dict]) -> str:
        """Determine overall trend from forecasts"""
        if len(forecasts) < 2:
            return "stable"
        
        first_half = np.mean([f["predicted_demand"] for f in forecasts[:len(forecasts)//2]])
        second_half = np.mean([f["predicted_demand"] for f in forecasts[len(forecasts)//2:]])
        
        change = (second_half - first_half) / first_half
        
        if change > 0.1:
            return "increasing"
        elif change < -0.1:
            return "decreasing"
        else:
            return "stable"
    
    def forecast_demand(
        self,
        category: str,
        location: Optional[Dict] = None,
        days_ahead: int = 30
    ) -> Dict:
        """
        Generate demand forecast for a material category
        
        In production, this would use:
        1. Historical transaction data
        2. ARIMA/Prophet for time-series forecasting
        3. External factors (economic indicators, policies, etc.)
        """
        baseline = self.baselines.get(category.lower(), 100)
        
        # Location adjustment
        if location:
            # Simulate location-based demand variation
            baseline *= random.uniform(0.8, 1.3)
        
        forecasts = self._generate_forecast(baseline, days_ahead)
        trend = self._determine_trend(forecasts)
        
        return {
            "category": category,
            "forecast": forecasts,
            "trend": trend,
            "confidence": 0.82
        }
    
    def get_demand_hotspots(
        self,
        category: Optional[str] = None
    ) -> List[Dict]:
        """
        Identify geographic demand hotspots
        
        In production, this would analyze:
        1. Transaction density by location
        2. Search/view patterns
        3. Industrial zones and recycling centers
        """
        # Simulate hotspots (major Indian cities)
        cities = [
            {"name": "Mumbai", "lat": 19.076, "lng": 72.8777, "demand_index": 95},
            {"name": "Delhi", "lat": 28.6139, "lng": 77.209, "demand_index": 92},
            {"name": "Bangalore", "lat": 12.9716, "lng": 77.5946, "demand_index": 88},
            {"name": "Chennai", "lat": 13.0827, "lng": 80.2707, "demand_index": 82},
            {"name": "Hyderabad", "lat": 17.385, "lng": 78.4867, "demand_index": 78},
            {"name": "Pune", "lat": 18.5204, "lng": 73.8567, "demand_index": 75},
            {"name": "Ahmedabad", "lat": 23.0225, "lng": 72.5714, "demand_index": 72},
            {"name": "Kolkata", "lat": 22.5726, "lng": 88.3639, "demand_index": 70},
        ]
        
        # Add random variation
        for city in cities:
            city["demand_index"] = min(100, max(0, city["demand_index"] + random.randint(-10, 10)))
            if category:
                city["category"] = category
        
        return sorted(cities, key=lambda x: x["demand_index"], reverse=True)
