"""
Recommendation Service
ML-based product recommendations using collaborative filtering and content-based filtering
"""

import numpy as np
from typing import List, Optional, Dict
from sklearn.metrics.pairwise import cosine_similarity
import random


class RecommendationService:
    """Service for generating personalized recommendations"""
    
    def __init__(self):
        self.category_embeddings = self._initialize_category_embeddings()
        self.quality_scores = {"A": 1.0, "B": 0.7, "C": 0.4}
    
    def _initialize_category_embeddings(self) -> Dict[str, np.ndarray]:
        """Initialize category embeddings for similarity calculations"""
        categories = [
            "plastic", "paper", "metal", "glass", "textile", 
            "electronics", "organic", "construction", "automotive"
        ]
        # Create random embeddings for demonstration
        # In production, these would be learned from data
        embeddings = {}
        for cat in categories:
            embeddings[cat] = np.random.rand(50)
        return embeddings
    
    def _calculate_distance_score(
        self, 
        user_location: Dict, 
        listing_location: Dict
    ) -> float:
        """Calculate distance-based score (closer = higher score)"""
        if not user_location or not listing_location:
            return 0.5  # Neutral score if no location
        
        # Haversine formula for distance
        lat1, lon1 = user_location.get("lat", 0), user_location.get("lng", 0)
        lat2, lon2 = listing_location.get("lat", 0), listing_location.get("lng", 0)
        
        R = 6371  # Earth's radius in km
        dlat = np.radians(lat2 - lat1)
        dlon = np.radians(lon2 - lon1)
        a = np.sin(dlat/2)**2 + np.cos(np.radians(lat1)) * np.cos(np.radians(lat2)) * np.sin(dlon/2)**2
        c = 2 * np.arcsin(np.sqrt(a))
        distance = R * c
        
        # Convert distance to score (max distance 100km = 0 score)
        max_distance = 100
        score = max(0, 1 - (distance / max_distance))
        return score
    
    def _get_match_reason(self, score: float, category: str) -> str:
        """Generate human-readable reason for the match"""
        reasons = [
            f"Popular in {category} category",
            "Matches your preferences",
            "Highly rated seller",
            "Great value for quality",
            "Recently added - be first to grab!",
            "Similar to items you've viewed",
            "Trending in your area",
            "Eco-friendly choice"
        ]
        
        if score > 0.8:
            return "Perfect match based on your interests!"
        elif score > 0.6:
            return random.choice(reasons[:4])
        else:
            return random.choice(reasons[4:])
    
    def get_recommendations(
        self,
        user_id: Optional[str] = None,
        location: Optional[Dict] = None,
        categories: Optional[List[str]] = None,
        limit: int = 10
    ) -> List[Dict]:
        """
        Generate personalized recommendations
        
        In production, this would:
        1. Load user's interaction history from database
        2. Use collaborative filtering on user-item matrix
        3. Apply content-based filtering on item features
        4. Combine scores with location-based ranking
        """
        recommendations = []
        
        # Simulate recommendations with synthetic data
        # In production, fetch from database and apply ML model
        sample_categories = categories or list(self.category_embeddings.keys())
        
        for i in range(limit):
            category = random.choice(sample_categories)
            quality = random.choice(list(self.quality_scores.keys()))
            
            # Calculate match score based on multiple factors
            base_score = random.uniform(0.5, 1.0)
            quality_score = self.quality_scores[quality]
            location_score = self._calculate_distance_score(
                location, 
                {"lat": location["lat"] + random.uniform(-0.5, 0.5), 
                 "lng": location["lng"] + random.uniform(-0.5, 0.5)} 
                if location else None
            )
            
            # Weighted combination
            match_score = (
                0.4 * base_score + 
                0.3 * quality_score + 
                0.3 * location_score
            )
            
            recommendations.append({
                "listing_id": f"listing_{i + 1}_{random.randint(1000, 9999)}",
                "match_score": round(match_score, 3),
                "reason": self._get_match_reason(match_score, category)
            })
        
        # Sort by match score
        recommendations.sort(key=lambda x: x["match_score"], reverse=True)
        return recommendations
    
    def get_similar_listings(
        self,
        listing_id: str,
        limit: int = 5
    ) -> List[Dict]:
        """
        Find similar listings using content-based filtering
        
        In production:
        1. Load listing features (category, quality, price, etc.)
        2. Calculate similarity with other listings
        3. Return top-N similar items
        """
        similar = []
        
        for i in range(limit):
            similarity = random.uniform(0.6, 0.95)
            similar.append({
                "listing_id": f"similar_{i + 1}_{random.randint(1000, 9999)}",
                "similarity_score": round(similarity, 3),
                "reason": "Similar category and quality"
            })
        
        similar.sort(key=lambda x: x["similarity_score"], reverse=True)
        return similar
