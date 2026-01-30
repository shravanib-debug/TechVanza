"""
Pricing Service
Dynamic pricing suggestions based on market conditions, demand, and competition
"""

import numpy as np
from typing import Dict, Optional, List
from datetime import datetime, timedelta
import random


class PricingService:
    """Service for dynamic pricing suggestions"""
    
    def __init__(self):
        # Base prices per kg for different categories
        self.base_prices = {
            "plastic": 15.0,
            "paper": 8.0,
            "metal": 45.0,
            "glass": 5.0,
            "textile": 25.0,
            "electronics": 100.0,
            "organic": 3.0,
            "construction": 12.0,
            "automotive": 80.0,
        }
        
        # Quality multipliers
        self.quality_multipliers = {
            "A": 1.3,
            "B": 1.0,
            "C": 0.7,
        }
        
        # Market condition factors
        self.demand_factors = {
            "high": 1.2,
            "medium": 1.0,
            "low": 0.85,
        }
    
    def _get_market_demand(self, category: str) -> str:
        """Simulate market demand level"""
        # In production, this would analyze actual transaction data
        demands = ["high", "medium", "low"]
        weights = [0.3, 0.5, 0.2]  # Slight bias towards medium
        return random.choices(demands, weights=weights)[0]
    
    def _get_seasonal_factor(self) -> float:
        """Get seasonal adjustment factor"""
        month = datetime.now().month
        # Higher demand in certain months (simplified)
        seasonal = {
            1: 0.9, 2: 0.95, 3: 1.0, 4: 1.05,
            5: 1.1, 6: 1.0, 7: 0.95, 8: 0.9,
            9: 1.0, 10: 1.1, 11: 1.15, 12: 1.0
        }
        return seasonal.get(month, 1.0)
    
    def _get_location_factor(self, location: Optional[Dict]) -> float:
        """Get location-based price adjustment"""
        if not location:
            return 1.0
        
        # In production, analyze local market prices
        # Simplified: urban areas have higher prices
        # Simulate based on latitude/longitude
        return random.uniform(0.9, 1.15)
    
    def _get_quantity_discount(self, quantity: float) -> float:
        """Calculate bulk quantity discount"""
        if quantity >= 1000:
            return 0.85  # 15% discount
        elif quantity >= 500:
            return 0.9   # 10% discount
        elif quantity >= 100:
            return 0.95  # 5% discount
        return 1.0
    
    def get_price_suggestion(
        self,
        category: str,
        quantity: float,
        quality: str,
        location: Optional[Dict] = None
    ) -> Dict:
        """
        Generate dynamic pricing suggestion
        
        Factors considered:
        1. Base price for category
        2. Quality multiplier
        3. Market demand
        4. Seasonal factors
        5. Location-based adjustment
        6. Quantity discount
        """
        # Get base price
        base_price = self.base_prices.get(category.lower(), 20.0)
        
        # Apply multipliers
        quality_mult = self.quality_multipliers.get(quality.upper(), 1.0)
        demand = self._get_market_demand(category)
        demand_mult = self.demand_factors[demand]
        seasonal_mult = self._get_seasonal_factor()
        location_mult = self._get_location_factor(location)
        quantity_disc = self._get_quantity_discount(quantity)
        
        # Calculate suggested price
        suggested = (
            base_price * 
            quality_mult * 
            demand_mult * 
            seasonal_mult * 
            location_mult * 
            quantity_disc
        )
        
        # Price range
        min_price = suggested * 0.85
        max_price = suggested * 1.2
        
        # Determine trend
        trend_map = {"high": "upward", "medium": "stable", "low": "downward"}
        
        # Calculate confidence
        confidence = 0.85 if quality in self.quality_multipliers else 0.7
        
        return {
            "suggested_price": round(suggested, 2),
            "min_price": round(min_price, 2),
            "max_price": round(max_price, 2),
            "confidence": confidence,
            "market_trend": trend_map[demand]
        }
    
    def get_price_trends(
        self,
        category: str,
        days: int = 30
    ) -> Dict:
        """
        Get historical price trends for a category
        
        In production, this would analyze actual transaction prices
        """
        base = self.base_prices.get(category.lower(), 20.0)
        
        trends = []
        for i in range(days):
            date = datetime.now() - timedelta(days=days - i)
            # Simulate price variation
            variation = 1.0 + np.sin(i / 7 * np.pi) * 0.1 + random.uniform(-0.05, 0.05)
            price = base * variation
            
            trends.append({
                "date": date.strftime("%Y-%m-%d"),
                "avg_price": round(price, 2),
                "volume": random.randint(10, 100)
            })
        
        return {
            "category": category,
            "trends": trends,
            "average_30d": round(sum(t["avg_price"] for t in trends) / len(trends), 2),
            "change_pct": round((trends[-1]["avg_price"] - trends[0]["avg_price"]) / trends[0]["avg_price"] * 100, 2)
        }
