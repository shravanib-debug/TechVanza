# Circular Economy Marketplace - ML Recommendation Service

A FastAPI-based microservice for product recommendations, demand forecasting, and dynamic pricing.

## Features

- **Personalized Recommendations**: ML-based product recommendations using collaborative filtering
- **Demand Forecasting**: Time-series prediction for waste material demand
- **Dynamic Pricing**: Intelligent pricing suggestions based on market conditions
- **Impact Metrics**: Environmental and social impact calculations

## Setup

```bash
# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows
venv\Scripts\activate
# Linux/Mac
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run the service
uvicorn main:app --reload --port 8001
```

## API Endpoints

- `POST /recommendations` - Get personalized recommendations
- `POST /pricing` - Get dynamic pricing suggestions
- `POST /demand-forecast` - Get demand forecasts
- `GET /health` - Health check

## Environment Variables

```
MONGODB_URI=mongodb://localhost:27017/circular-marketplace
MODEL_PATH=./models
```
