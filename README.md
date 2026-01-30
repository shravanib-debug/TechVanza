# Circular Economy Marketplace
### Connecting Waste to Value 🌍♻️

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![React](https://img.shields.io/badge/React-18+-61DAFB?logo=react)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=node.js)](https://nodejs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.100+-009688?logo=fastapi)](https://fastapi.tiangolo.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-6+-47A248?logo=mongodb)](https://www.mongodb.com/)

A full-stack platform leveraging ML-powered recommendations to connect waste generators, recyclers, and manufacturers in India's circular economy. Features Uber-like intelligent buyer-seller matching based on location, quality, and demand.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features & Deliverables Tracker](#features--deliverables-tracker)
- [Tech Stack](#tech-stack)
- [Complete Folder Structure](#complete-folder-structure)
- [File Documentation](#file-documentation)
- [Installation](#installation)
- [Development](#development)
- [API Documentation](#api-documentation)
- [ML Integration](#ml-integration)
- [Contributing](#contributing)

---

## 🎯 Overview

**Problem:** India generates 377 million tons of waste annually, with 70% of recyclable materials lost due to fragmented ecosystems.

**Solution:** A transparent digital marketplace with ML-powered matching that connects:
- Waste Generators (factories, industries)
- Recyclers (processing units)
- Manufacturers (sourcing recycled materials)
- Informal Workers (waste collectors)

**Key Innovation:** Uber-style intelligent recommendations - when a new listing is posted, the platform automatically suggests it to nearby buyers with high match scores based on their preferences, location, and historical behavior.

---

## ✅ Features & Deliverables Tracker

### 🟢 Phase 1: MVP (Months 1-3)

#### Core Platform Features

| Feature | Component | Status | Priority | Deliverables |
|---------|-----------|--------|----------|--------------|
| **F1: User Management** | | | | |
| F1.1: User Registration | `frontend/src/pages/Register.jsx`<br>`backend/src/controllers/auth.controller.js` | 🔲 Not Started | P0 | - Email/Phone signup<br>- OTP verification<br>- Role selection UI |
| F1.2: Multi-role Support | `backend/src/models/User.js`<br>`frontend/src/components/auth/RoleSelector.jsx` | 🔲 Not Started | P0 | - 4 user roles (Generator, Recycler, Manufacturer, Worker)<br>- Role-based dashboards |
| F1.3: Profile Management | `frontend/src/pages/Profile.jsx`<br>`backend/src/controllers/user.controller.js` | 🔲 Not Started | P0 | - Profile CRUD<br>- Avatar upload<br>- Verification badges |
| F1.4: KYC Verification | `frontend/src/components/profile/VerificationForm.jsx`<br>`backend/src/services/kyc.service.js` | 🔲 Not Started | P1 | - Document upload<br>- Admin approval workflow |
| F1.5: RBAC | `backend/src/middlewares/rbac.middleware.js` | 🔲 Not Started | P0 | - Route protection<br>- Permission checks |
| **F2: Material Listing System** | | | | |
| F2.1: Create Listing | `frontend/src/pages/CreateListing.jsx`<br>`backend/src/controllers/listing.controller.js` | 🔲 Not Started | P0 | - Form with validation<br>- Multi-step wizard |
| F2.2: Material Categories | `frontend/src/components/listings/CategorySelector.jsx`<br>`backend/src/models/Category.js` | 🔲 Not Started | P0 | - 7 material types<br>- Sub-categories |
| F2.3: Quality Grading | `frontend/src/components/listings/QualityGradeSelector.jsx` | 🔲 Not Started | P0 | - A/B/C grade system<br>- Grade descriptions |
| F2.4: Photo Upload | `frontend/src/components/listings/ImageUpload.jsx`<br>`backend/src/services/upload.service.js` | 🔲 Not Started | P0 | - Max 5 images<br>- S3 integration<br>- Image compression |
| F2.5: Location Tagging | `frontend/src/components/listings/LocationPicker.jsx` | 🔲 Not Started | P0 | - GPS auto-detect<br>- Manual address<br>- Google Maps integration |
| F2.6: Availability Status | `frontend/src/components/listings/AvailabilityToggle.jsx` | 🔲 Not Started | P1 | - Toggle available/unavailable<br>- Auto-expire logic |
| F2.7: Bulk Upload | `frontend/src/components/listings/BulkUpload.jsx`<br>`backend/src/controllers/listing.controller.js` | 🔲 Not Started | P2 | - CSV template<br>- Batch processing |
| **F3: Smart Matching & Discovery** | | | | |
| F3.1: Search & Filters | `frontend/src/components/search/SearchBar.jsx`<br>`frontend/src/components/search/FilterPanel.jsx` | 🔲 Not Started | P0 | - Full-text search<br>- Multi-select filters<br>- Price range slider |
| F3.2: Map-based Discovery | `frontend/src/components/map/MapView.jsx`<br>`frontend/src/components/map/MarkerCluster.jsx` | 🔲 Not Started | P0 | - Google Maps integration<br>- Cluster markers<br>- Radius search |
| F3.3: ML Recommendations | `frontend/src/components/recommendations/RecommendationList.jsx`<br>`ml-service/app/api/v1/recommendations.py` | 🔲 Not Started | P0 | - Personalized listings<br>- Real-time scoring<br>- Uber-like push notifications |
| F3.4: Save Favorites | `frontend/src/redux/slices/listingSlice.js` | 🔲 Not Started | P1 | - Wishlist feature<br>- Save/unsave |
| F3.5: Real-time Updates | `backend/src/socket/handlers/listing.handler.js` | 🔲 Not Started | P1 | - WebSocket events<br>- Live availability |
| **F4: Transaction Management** | | | | |
| F4.1: Quote Request | `frontend/src/components/transactions/QuoteRequest.jsx`<br>`backend/src/controllers/transaction.controller.js` | 🔲 Not Started | P0 | - Request form<br>- Auto-populate data |
| F4.2: Negotiation | `frontend/src/components/transactions/NegotiationPanel.jsx` | 🔲 Not Started | P0 | - Counter-offers<br>- Offer history<br>- Accept/reject |
| F4.3: Order Placement | `frontend/src/pages/Orders.jsx` | 🔲 Not Started | P0 | - Order summary<br>- Delivery details |
| F4.4: Payment Integration | `backend/src/services/payment.service.js`<br>`frontend/src/components/transactions/PaymentForm.jsx` | 🔲 Not Started | P0 | - Razorpay integration<br>- Payment gateway<br>- Order confirmation |
| F4.5: Digital Wallet | `frontend/src/pages/Wallet.jsx`<br>`backend/src/models/Wallet.js` | 🔲 Not Started | P0 | - Wallet balance<br>- Add money<br>- Withdraw<br>- Transaction history |
| F4.6: Transaction History | `frontend/src/components/transactions/TransactionHistory.jsx` | 🔲 Not Started | P1 | - List all transactions<br>- Filter by status |
| F4.7: Invoice Generation | `backend/src/services/invoice.service.js`<br>`frontend/src/components/transactions/InvoiceViewer.jsx` | 🔲 Not Started | P1 | - Auto-generate PDF<br>- Download invoice |
| **F5: Transparency & Tracking** | | | | |
| F5.1: Provenance Tracking | `frontend/src/components/tracking/ProvenanceViewer.jsx`<br>`backend/src/models/ProvenanceLog.js` | 🔲 Not Started | P1 | - Material journey<br>- Blockchain-inspired ledger |
| F5.2: Transaction Ledger | `backend/src/models/Transaction.js` | 🔲 Not Started | P1 | - Immutable logs<br>- Audit trail |
| F5.3: Quality Checkpoints | `frontend/src/components/tracking/StatusBadge.jsx` | 🔲 Not Started | P2 | - Verification stages<br>- Quality stamps |
| F5.4: Delivery Tracking | `frontend/src/components/tracking/DeliveryTracker.jsx` | 🔲 Not Started | P2 | - Live tracking<br>- Status updates |
| F5.5: Certificates | `backend/src/services/certificate.service.js` | 🔲 Not Started | P2 | - Digital certificates<br>- PDF generation |
| **F6: Pricing & Market Intelligence** | | | | |
| F6.1: Market Dashboard | `frontend/src/components/dashboard/PriceChart.jsx` | 🔲 Not Started | P1 | - Real-time pricing<br>- Charts & graphs |
| F6.2: Price History | `ml-service/app/services/pricing_service.py` | 🔲 Not Started | P1 | - Historical trends<br>- Time-series data |
| F6.3: Dynamic Pricing | `ml-service/app/models/pricing/price_predictor.py` | 🔲 Not Started | P1 | - ML price suggestions<br>- Demand-based pricing |
| F6.4: Demand Analytics | `frontend/src/components/dashboard/DemandChart.jsx`<br>`ml-service/app/services/demand_service.py` | 🔲 Not Started | P1 | - Demand forecasting<br>- Trend analysis |
| **F7: Communication** | | | | |
| F7.1: In-app Messaging | `frontend/src/pages/Messages.jsx`<br>`backend/src/socket/handlers/message.handler.js` | 🔲 Not Started | P0 | - Real-time chat<br>- File attachments<br>- Read receipts |
| F7.2: SMS Notifications | `backend/src/services/sms.service.js` | 🔲 Not Started | P0 | - Twilio integration<br>- OTP & alerts |
| F7.3: WhatsApp Notifications | `backend/src/services/whatsapp.service.js` | 🔲 Not Started | P1 | - WhatsApp Business API<br>- Order updates |
| F7.4: Email Alerts | `backend/src/services/email.service.js` | 🔲 Not Started | P1 | - Nodemailer setup<br>- Template engine |
| F7.5: Push Notifications | `frontend/public/service-worker.js`<br>`backend/src/services/notification.service.js` | 🔲 Not Started | P1 | - Web push<br>- Service worker |
| **F8: Admin Dashboard** | | | | |
| F8.1: User Management | `frontend/src/pages/AdminPanel.jsx`<br>`backend/src/controllers/admin.controller.js` | 🔲 Not Started | P1 | - User list/edit/delete<br>- Ban users |
| F8.2: Listing Moderation | `frontend/src/components/admin/ListingModeration.jsx` | 🔲 Not Started | P1 | - Approve/reject listings<br>- Moderation queue |
| F8.3: Transaction Monitoring | `frontend/src/components/admin/TransactionMonitor.jsx` | 🔲 Not Started | P1 | - View all transactions<br>- Resolve disputes |
| F8.4: Analytics & Reporting | `frontend/src/components/admin/Analytics.jsx` | 🔲 Not Started | P1 | - Platform metrics<br>- Revenue reports<br>- User growth |
| F8.5: System Health | `backend/src/routes/admin.routes.js` | 🔲 Not Started | P2 | - Server status<br>- Database health<br>- API performance |

---

### 🟡 Phase 2: Enhancement (Months 4-6)

| Feature | Component | Status | Priority | Deliverables |
|---------|-----------|--------|----------|--------------|
| **F9: Logistics Integration** | | | | |
| F9.1: Partner Network | TBD | 🔲 Not Started | P2 | - Transporter onboarding<br>- Partner dashboard |
| F9.2: Route Optimization | `ml-service/app/models/routing/route_optimizer.py` | 🔲 Not Started | P2 | - ML route planning<br>- Cost optimization |
| F9.3: Pickup Scheduling | TBD | 🔲 Not Started | P2 | - Calendar integration<br>- Slot booking |
| F9.4: Delivery Tracking | TBD | 🔲 Not Started | P2 | - GPS tracking<br>- ETA calculation |
| **F10: Social Features** | | | | |
| F10.1: Ratings & Reviews | `frontend/src/components/profile/ReviewList.jsx`<br>`backend/src/models/Review.js` | 🔲 Not Started | P1 | - 5-star rating<br>- Written reviews |
| F10.2: Verified Badges | `frontend/src/components/profile/VerificationBadge.jsx` | 🔲 Not Started | P1 | - KYC badge<br>- Trust score |
| F10.3: Trust Score | `backend/src/services/trust.service.js` | 🔲 Not Started | P1 | - Algorithmic scoring<br>- History-based |
| F10.4: Community Forums | TBD | 🔲 Not Started | P3 | - Discussion boards<br>- Q&A |
| **F11: Advanced Analytics** | | | | |
| F11.1: Demand Forecasting | `ml-service/app/models/demand/lstm_forecaster.py` | 🔲 Not Started | P2 | - LSTM model<br>- Seasonal predictions |
| F11.2: Trend Analysis | `frontend/src/components/analytics/TrendChart.jsx` | 🔲 Not Started | P2 | - Material trends<br>- Regional insights |
| F11.3: Impact Metrics | TBD | 🔲 Not Started | P2 | - CO2 saved<br>- Waste diverted |
| F11.4: Carbon Credits | TBD | 🔲 Not Started | P3 | - Credit calculation<br>- Reporting |

---

### 🔵 Phase 3: Scale (Months 7-9)

| Feature | Status | Priority |
|---------|--------|----------|
| Multi-language Support | 🔲 Not Started | P2 |
| Regional Expansion | 🔲 Not Started | P1 |
| Mobile App (React Native) | 🔲 Not Started | P1 |
| Blockchain Integration | 🔲 Not Started | P3 |

---

## 🛠️ Tech Stack

### Frontend (React.js + JSX)
```
React 18+                    - UI library
Redux Toolkit + RTK Query    - State management
Material-UI (MUI) v5         - UI components
React Router v6              - Routing
React Hook Form + Yup        - Forms & validation
Axios                        - HTTP client
Socket.io Client             - WebSocket
Google Maps API              - Maps & geolocation
Recharts                     - Charts
Create React App / Vite      - Build tool
```

### Backend (Node.js + Express)
```
Express.js 4.x               - Web framework
MongoDB 6.x (Mongoose)       - Database
Redis 7.x                    - Caching & sessions
JWT + bcrypt                 - Authentication
Socket.io                    - Real-time communication
Multer + AWS S3              - File uploads
Twilio API                   - SMS/WhatsApp
Razorpay/Stripe              - Payments
Nodemailer                   - Email
Winston                      - Logging
Joi/Express-validator        - Validation
```

### ML Service (Python + FastAPI)
```
FastAPI                      - API framework
scikit-learn                 - ML algorithms
TensorFlow/PyTorch           - Deep learning
pandas + numpy               - Data processing
geopy                        - Geospatial calculations
OR-Tools                     - Route optimization
Redis                        - Model caching
Motor (MongoDB async)        - Database
Pydantic                     - Data validation
```

### DevOps & Infrastructure
```
Docker + Docker Compose      - Containerization
GitHub Actions               - CI/CD
MongoDB Atlas                - Cloud database
AWS S3                       - Object storage
PM2                          - Process management
Nginx                        - Reverse proxy
Sentry                       - Error tracking
```

---

## 📁 Complete Folder Structure

```
circular-economy-marketplace/
│
├── README.md                           # This file - project overview + tracker
├── .gitignore                          # Git ignore patterns
├── .env.example                        # Environment variables template
├── docker-compose.yml                  # Multi-container orchestration
├── package.json                        # Root package.json (workspaces)
│
├── frontend/                           # React frontend (JSX only)
│   ├── package.json
│   ├── jsconfig.json                   # JavaScript project config
│   ├── .env.example
│   │
│   ├── public/
│   │   ├── index.html                  # HTML template
│   │   ├── manifest.json               # PWA manifest
│   │   ├── robots.txt
│   │   ├── favicon.ico
│   │   └── service-worker.js           # Service worker for push notifications
│   │
│   └── src/
│       ├── index.js                    # Entry point - ReactDOM.render
│       ├── App.js                      # Root component - routes & providers
│       ├── setupTests.js               # Jest setup
│       ├── reportWebVitals.js          # Performance monitoring
│       │
│       ├── assets/
│       │   ├── images/                 # Image assets
│       │   ├── icons/                  # Icon files
│       │   └── fonts/                  # Custom fonts
│       │
│       ├── components/                 # Reusable React components
│       │   ├── common/                 # Generic UI components
│       │   │   ├── Button.jsx          # Custom button component
│       │   │   ├── Input.jsx           # Form input with validation
│       │   │   ├── Select.jsx          # Dropdown select
│       │   │   ├── Modal.jsx           # Modal dialog
│       │   │   ├── Card.jsx            # Card container
│       │   │   ├── Loader.jsx          # Loading spinner
│       │   │   ├── Toast.jsx           # Toast notifications
│       │   │   ├── Navbar.jsx          # Top navigation bar
│       │   │   ├── Footer.jsx          # Footer component
│       │   │   ├── Pagination.jsx      # Pagination controls
│       │   │   ├── ErrorBoundary.jsx   # Error boundary wrapper
│       │   │   └── index.js            # Export all common components
│       │   │
│       │   ├── layout/
│       │   │   ├── MainLayout.jsx      # Main app layout wrapper
│       │   │   ├── DashboardLayout.jsx # Dashboard layout with sidebar
│       │   │   ├── AuthLayout.jsx      # Authentication pages layout
│       │   │   └── index.js
│       │   │
│       │   ├── auth/
│       │   │   ├── LoginForm.jsx       # Login form with validation
│       │   │   ├── RegisterForm.jsx    # Multi-step registration
│       │   │   ├── ForgotPassword.jsx  # Password reset request
│       │   │   ├── OTPVerification.jsx # OTP input & verification
│       │   │   ├── RoleSelector.jsx    # User role selection (Generator/Recycler/etc)
│       │   │   └── index.js
│       │   │
│       │   ├── listings/
│       │   │   ├── ListingCard.jsx     # Card view of a single listing
│       │   │   ├── ListingGrid.jsx     # Grid layout of listings
│       │   │   ├── ListingForm.jsx     # Create/edit listing form
│       │   │   ├── ListingDetail.jsx   # Full listing details page
│       │   │   ├── ListingFilters.jsx  # Search filters sidebar
│       │   │   ├── MaterialSelector.jsx # Material type dropdown
│       │   │   ├── QualityGradeSelector.jsx # A/B/C grade selector
│       │   │   ├── ImageUpload.jsx     # Multi-image upload with preview
│       │   │   ├── LocationPicker.jsx  # Google Maps location picker
│       │   │   ├── BulkUpload.jsx      # CSV bulk upload
│       │   │   └── index.js
│       │   │
│       │   ├── recommendations/
│       │   │   ├── RecommendationCard.jsx      # ML-recommended listing card
│       │   │   ├── RecommendationList.jsx      # List of recommendations
│       │   │   ├── SmartMatchBadge.jsx         # "95% Match" badge
│       │   │   ├── MatchScoreIndicator.jsx     # Visual score indicator
│       │   │   ├── NearbyListings.jsx          # Map-based nearby view
│       │   │   └── index.js
│       │   │
│       │   ├── map/
│       │   │   ├── MapView.jsx         # Google Maps container
│       │   │   ├── MarkerCluster.jsx   # Clustered map markers
│       │   │   ├── LocationMarker.jsx  # Single listing marker
│       │   │   ├── RoutePolyline.jsx   # Delivery route visualization
│       │   │   └── index.js
│       │   │
│       │   ├── transactions/
│       │   │   ├── OrderCard.jsx       # Order summary card
│       │   │   ├── QuoteRequest.jsx    # Quote request form
│       │   │   ├── NegotiationPanel.jsx # Counter-offer UI
│       │   │   ├── PaymentForm.jsx     # Razorpay payment integration
│       │   │   ├── InvoiceViewer.jsx   # PDF invoice viewer
│       │   │   ├── TransactionHistory.jsx # Transaction list table
│       │   │   └── index.js
│       │   │
│       │   ├── wallet/
│       │   │   ├── WalletCard.jsx      # Wallet balance display
│       │   │   ├── AddMoney.jsx        # Add money form
│       │   │   ├── Withdraw.jsx        # Withdrawal form
│       │   │   ├── TransactionList.jsx # Wallet transaction history
│       │   │   └── index.js
│       │   │
│       │   ├── messaging/
│       │   │   ├── ChatWindow.jsx      # Chat interface
│       │   │   ├── MessageList.jsx     # Message thread
│       │   │   ├── MessageInput.jsx    # Text input with send button
│       │   │   ├── FileAttachment.jsx  # File upload in chat
│       │   │   └── index.js
│       │   │
│       │   ├── notifications/
│       │   │   ├── NotificationBell.jsx    # Bell icon with count badge
│       │   │   ├── NotificationPanel.jsx   # Dropdown notification list
│       │   │   ├── NotificationItem.jsx    # Single notification
│       │   │   └── index.js
│       │   │
│       │   ├── dashboard/
│       │   │   ├── StatsCard.jsx       # Metric card (sales, orders, etc)
│       │   │   ├── PriceChart.jsx      # Line chart for price trends
│       │   │   ├── DemandChart.jsx     # Bar chart for demand
│       │   │   ├── RecentActivity.jsx  # Activity feed
│       │   │   └── index.js
│       │   │
│       │   ├── admin/
│       │   │   ├── UserManagement.jsx      # User table with actions
│       │   │   ├── ListingModeration.jsx   # Moderation queue
│       │   │   ├── Analytics.jsx           # Platform analytics
│       │   │   └── index.js
│       │   │
│       │   ├── profile/
│       │   │   ├── ProfileCard.jsx         # User profile display
│       │   │   ├── ProfileEdit.jsx         # Edit profile form
│       │   │   ├── VerificationBadge.jsx   # Verified checkmark badge
│       │   │   ├── ReviewList.jsx          # User reviews
│       │   │   └── index.js
│       │   │
│       │   └── tracking/
│       │       ├── TrackingTimeline.jsx    # Order progress timeline
│       │       ├── ProvenanceViewer.jsx    # Material journey visualization
│       │       └── index.js
│       │
│       ├── pages/                      # Page-level components
│       │   ├── Home.jsx                # Landing page
│       │   ├── Login.jsx               # Login page
│       │   ├── Register.jsx            # Registration page
│       │   ├── Dashboard.jsx           # User dashboard
│       │   ├── Listings.jsx            # Browse listings
│       │   ├── CreateListing.jsx       # Create new listing
│       │   ├── ListingDetail.jsx       # Single listing page
│       │   ├── Marketplace.jsx         # Main marketplace with filters
│       │   ├── Messages.jsx            # Messaging page
│       │   ├── Transactions.jsx        # Transaction history
│       │   ├── Profile.jsx             # User profile
│       │   ├── Wallet.jsx              # Wallet management
│       │   ├── Analytics.jsx           # Analytics dashboard
│       │   ├── Settings.jsx            # User settings
│       │   ├── AdminPanel.jsx          # Admin dashboard
│       │   ├── NotFound.jsx            # 404 page
│       │   └── index.js
│       │
│       ├── redux/                      # Redux state management
│       │   ├── store.js                # Redux store configuration
│       │   ├── rootReducer.js          # Combine all reducers
│       │   ├── hooks.js                # Custom hooks (useAppDispatch, useAppSelector)
│       │   │
│       │   ├── slices/                 # Redux slices
│       │   │   ├── authSlice.js        # Auth state (user, token, isAuthenticated)
│       │   │   ├── userSlice.js        # User profile state
│       │   │   ├── listingSlice.js     # Listings state
│       │   │   ├── recommendationSlice.js  # ML recommendations state
│       │   │   ├── transactionSlice.js     # Transactions state
│       │   │   ├── walletSlice.js      # Wallet state
│       │   │   ├── messageSlice.js     # Messages state
│       │   │   ├── notificationSlice.js # Notifications state
│       │   │   ├── uiSlice.js          # UI state (modals, loaders, etc)
│       │   │   └── index.js
│       │   │
│       │   └── api/                    # RTK Query API slices
│       │       ├── apiSlice.js         # Base API configuration
│       │       ├── authApi.js          # Auth endpoints
│       │       ├── listingApi.js       # Listing CRUD endpoints
│       │       ├── recommendationApi.js # ML recommendation endpoints
│       │       ├── transactionApi.js   # Transaction endpoints
│       │       ├── walletApi.js        # Wallet endpoints
│       │       ├── messageApi.js       # Messaging endpoints
│       │       └── index.js
│       │
│       ├── services/                   # API service layer
│       │   ├── api.js                  # Axios instance with interceptors
│       │   ├── socket.js               # Socket.io client setup
│       │   ├── auth.service.js         # Auth API calls
│       │   ├── listing.service.js      # Listing API calls
│       │   ├── recommendation.service.js # Recommendation API
│       │   ├── upload.service.js       # File upload to S3
│       │   └── index.js
│       │
│       ├── hooks/                      # Custom React hooks
│       │   ├── useAuth.js              # Authentication hook
│       │   ├── useSocket.js            # WebSocket connection hook
│       │   ├── useGeolocation.js       # Get user's GPS location
│       │   ├── useDebounce.js          # Debounce hook
│       │   ├── useInfiniteScroll.js    # Infinite scrolling
│       │   ├── useLocalStorage.js      # localStorage wrapper
│       │   └── index.js
│       │
│       ├── utils/                      # Utility functions
│       │   ├── constants.js            # App constants (API_URL, ROLES, etc)
│       │   ├── validators.js           # Validation helpers
│       │   ├── formatters.js           # Data formatters (date, currency, etc)
│       │   ├── dateUtils.js            # Date manipulation
│       │   ├── locationUtils.js        # Geolocation helpers (distance calculation)
│       │   ├── priceUtils.js           # Price formatting
│       │   └── index.js
│       │
│       ├── routes/                     # Routing configuration
│       │   ├── AppRoutes.jsx           # Main route definitions
│       │   ├── ProtectedRoute.jsx      # Auth-required routes
│       │   ├── PublicRoute.jsx         # Public-only routes (redirect if logged in)
│       │   ├── AdminRoute.jsx          # Admin-only routes
│       │   └── index.js
│       │
│       ├── styles/                     # Global styles
│       │   ├── index.css               # Main stylesheet imports
│       │   ├── variables.css           # CSS custom properties
│       │   ├── reset.css               # CSS reset/normalize
│       │   ├── animations.css          # Keyframe animations
│       │   └── utilities.css           # Utility classes
│       │
│       ├── themes/                     # Theme configuration
│       │   ├── muiTheme.js             # Material-UI theme customization
│       │   ├── colors.js               # Color palette
│       │   └── typography.js           # Typography settings
│       │
│       └── contexts/                   # React Context providers
│           ├── AuthContext.jsx         # Authentication context
│           ├── ThemeContext.jsx        # Theme switching context
│           ├── SocketContext.jsx       # WebSocket context
│           └── index.js
│
├── backend/                            # Node.js + Express backend
│   ├── package.json
│   ├── .env.example
│   ├── nodemon.json                    # Nodemon configuration
│   ├── ecosystem.config.js             # PM2 process manager config
│   │
│   └── src/
│       ├── index.js                    # Entry point - starts server
│       ├── app.js                      # Express app setup (middleware, routes)
│       ├── server.js                   # HTTP server creation
│       │
│       ├── config/                     # Configuration files
│       │   ├── database.js             # MongoDB connection
│       │   ├── redis.js                # Redis client setup
│       │   ├── s3.js                   # AWS S3 configuration
│       │   ├── twilio.js               # Twilio SMS/WhatsApp config
│       │   ├── razorpay.js             # Razorpay payment config
│       │   ├── socket.js               # Socket.io configuration
│       │   ├── logger.js               # Winston logger setup
│       │   └── index.js
│       │
│       ├── models/                     # Mongoose models
│       │   ├── User.js                 # User schema (name, email, role, location, etc)
│       │   ├── Listing.js              # Listing schema (material, price, location, etc)
│       │   ├── Transaction.js          # Transaction schema (buyer, seller, amount, etc)
│       │   ├── Order.js                # Order details
│       │   ├── Wallet.js               # User wallet (balance, currency)
│       │   ├── WalletTransaction.js    # Wallet transaction log
│       │   ├── Message.js              # Chat messages
│       │   ├── Conversation.js         # Chat conversations
│       │   ├── Notification.js         # Push notifications
│       │   ├── Review.js               # User reviews & ratings
│       │   ├── ProvenanceLog.js        # Material provenance tracking
│       │   ├── Payment.js              # Payment records
│       │   └── index.js
│       │
│       ├── controllers/                # Route handlers (business logic)
│       │   ├── auth.controller.js      # register, login, logout, refreshToken
│       │   ├── user.controller.js      # getProfile, updateProfile, uploadAvatar
│       │   ├── listing.controller.js   # CRUD operations, getNearby, bulkUpload
│       │   ├── recommendation.controller.js # getRecommendations (calls ML service)
│       │   ├── transaction.controller.js    # createQuote, acceptOffer, placeOrder
│       │   ├── wallet.controller.js         # getBalance, addMoney, withdraw
│       │   ├── message.controller.js        # sendMessage, getConversations
│       │   ├── notification.controller.js   # getNotifications, markAsRead
│       │   ├── review.controller.js         # createReview, getReviews
│       │   ├── upload.controller.js         # uploadToS3, deleteFromS3
│       │   ├── admin.controller.js          # User management, moderation
│       │   └── index.js
│       │
│       ├── routes/                     # Express routes
│       │   ├── index.js                # Main router - combines all routes
│       │   ├── auth.routes.js          # /api/v1/auth/*
│       │   ├── user.routes.js          # /api/v1/users/*
│       │   ├── listing.routes.js       # /api/v1/listings/*
│       │   ├── recommendation.routes.js # /api/v1/recommendations/*
│       │   ├── transaction.routes.js   # /api/v1/transactions/*
│       │   ├── wallet.routes.js        # /api/v1/wallet/*
│       │   ├── message.routes.js       # /api/v1/messages/*
│       │   ├── notification.routes.js  # /api/v1/notifications/*
│       │   ├── review.routes.js        # /api/v1/reviews/*
│       │   ├── upload.routes.js        # /api/v1/upload/*
│       │   └── admin.routes.js         # /api/v1/admin/*
│       │
│       ├── middlewares/                # Express middleware
│       │   ├── auth.middleware.js      # JWT token verification
│       │   ├── rbac.middleware.js      # Role-based access control
│       │   ├── validation.middleware.js # Request validation (Joi schemas)
│       │   ├── error.middleware.js     # Global error handler
│       │   ├── upload.middleware.js    # Multer file upload
│       │   ├── rateLimit.middleware.js # Rate limiting
│       │   ├── cors.middleware.js      # CORS configuration
│       │   ├── logger.middleware.js    # Request logging
│       │   └── index.js
│       │
│       ├── services/                   # Business logic services
│       │   ├── auth.service.js         # Auth logic (password hashing, token generation)
│       │   ├── user.service.js         # User CRUD operations
│       │   ├── listing.service.js      # Listing business logic
│       │   ├── recommendation.service.js # ML API client, fallback logic
│       │   ├── transaction.service.js      # Transaction processing
│       │   ├── wallet.service.js       # Wallet operations
│       │   ├── message.service.js      # Chat logic
│       │   ├── notification.service.js # Push notification sending
│       │   ├── sms.service.js          # Twilio SMS integration
│       │   ├── whatsapp.service.js     # WhatsApp Business API
│       │   ├── email.service.js        # Nodemailer email sending
│       │   ├── payment.service.js      # Razorpay integration
│       │   ├── upload.service.js       # S3 file upload/delete
│       │   ├── ml.service.js           # HTTP client for ML service
│       │   └── index.js
│       │
│       ├── validators/                 # Joi validation schemas
│       │   ├── auth.validator.js       # Login, register schemas
│       │   ├── user.validator.js       # Profile update schema
│       │   ├── listing.validator.js    # Listing create/update schemas
│       │   ├── transaction.validator.js # Transaction schemas
│       │   └── index.js
│       │
│       ├── utils/                      # Utility functions
│       │   ├── logger.js               # Winston logger instance
│       │   ├── crypto.js               # Encryption/decryption helpers
│       │   ├── jwt.js                  # JWT sign/verify functions
│       │   ├── validators.js           # Custom validation helpers
│       │   ├── formatters.js           # Data formatters
│       │   ├── constants.js            # Backend constants
│       │   ├── errors.js               # Custom error classes
│       │   └── index.js
│       │
│       ├── socket/                     # Socket.io (WebSocket) handlers
│       │   ├── index.js                # Socket server setup
│       │   ├── handlers/
│       │   │   ├── connection.handler.js   # User connect/disconnect
│       │   │   ├── message.handler.js      # Chat messages
│       │   │   ├── notification.handler.js # Real-time notifications
│       │   │   ├── listing.handler.js      # Live listing updates
│       │   │   └── index.js
│       │   └── middleware/
│       │       ├── auth.middleware.js      # Socket auth verification
│       │       └── index.js
│       │
│       ├── jobs/                       # Background jobs (cron, queue)
│       │   ├── index.js                # Job scheduler setup
│       │   ├── notificationJob.js      # Send scheduled notifications
│       │   ├── cleanupJob.js           # Database cleanup (expired listings)
│       │   ├── analyticsJob.js         # Aggregate analytics data
│       │   └── recommendationJob.js    # Batch recommendation updates
│       │
│       ├── db/                         # Database utilities
│       │   ├── connection.js           # MongoDB connection helper
│       │   ├── seed.js                 # Database seeding script
│       │   └── migrations/             # Migration scripts
│       │
│       └── tests/                      # Backend tests
│           ├── setup.js                # Test setup/teardown
│           ├── unit/                   # Unit tests
│           │   ├── services/
│           │   ├── models/
│           │   └── utils/
│           ├── integration/            # Integration tests
│           │   ├── auth.test.js
│           │   ├── listing.test.js
│           │   └── transaction.test.js
│           └── e2e/                    # End-to-end tests
│               └── flows.test.js
│
├── ml-service/                         # Python FastAPI ML service
│   ├── requirements.txt                # Python dependencies
│   ├── pyproject.toml                  # Python project config
│   ├── .env.example
│   ├── Dockerfile
│   │
│   ├── app/
│   │   ├── main.py                     # FastAPI app entry point
│   │   ├── config.py                   # Configuration management
│   │   ├── __init__.py
│   │   │
│   │   ├── api/                        # API endpoints
│   │   │   ├── __init__.py
│   │   │   ├── v1/
│   │   │   │   ├── __init__.py
│   │   │   │   ├── recommendations.py  # POST /ml/recommend/listings, /buyers
│   │   │   │   ├── pricing.py          # POST /ml/predict/price
│   │   │   │   ├── demand.py           # POST /ml/analyze/demand
│   │   │   │   ├── quality.py          # POST /ml/classify/quality (image)
│   │   │   │   ├── route.py            # POST /ml/optimize/route
│   │   │   │   └── health.py           # GET /ml/health
│   │   │   └── deps.py                 # Dependency injection
│   │   │
│   │   ├── models/                     # ML model classes
│   │   │   ├── __init__.py
│   │   │   ├── base_model.py           # Base model class
│   │   │   ├── recommendation/
│   │   │   │   ├── __init__.py
│   │   │   │   ├── collaborative_filter.py # Collaborative filtering
│   │   │   │   ├── content_based.py        # Content-based filtering
│   │   │   │   ├── hybrid_model.py         # Hybrid recommendation
│   │   │   │   └── neural_cf.py            # Neural collaborative filtering
│   │   │   ├── pricing/
│   │   │   │   ├── __init__.py
│   │   │   │   ├── price_predictor.py      # Regression model for pricing
│   │   │   │   └── elasticity_model.py     # Price elasticity model
│   │   │   ├── demand/
│   │   │   │   ├── __init__.py
│   │   │   │   ├── arima_model.py          # ARIMA time-series
│   │   │   │   └── lstm_forecaster.py      # LSTM demand forecasting
│   │   │   ├── quality/
│   │   │   │   ├── __init__.py
│   │   │   │   ├── image_classifier.py     # CNN for quality grading
│   │   │   │   └── nlp_analyzer.py         # NLP for description analysis
│   │   │   └── routing/
│   │   │       ├── __init__.py
│   │   │       └── route_optimizer.py      # OR-Tools route optimization
│   │   │
│   │   ├── services/                   # Business logic services
│   │   │   ├── __init__.py
│   │   │   ├── recommendation_service.py   # Core recommendation logic
│   │   │   ├── pricing_service.py          # Price prediction service
│   │   │   ├── demand_service.py           # Demand forecasting service
│   │   │   ├── quality_service.py          # Quality classification service
│   │   │   ├── feature_engineering.py      # Feature extraction
│   │   │   ├── model_registry.py           # Model versioning & loading
│   │   │   └── cache_service.py            # Redis caching for predictions
│   │   │
│   │   ├── schemas/                    # Pydantic data validation schemas
│   │   │   ├── __init__.py
│   │   │   ├── recommendation.py       # Request/response schemas
│   │   │   ├── pricing.py
│   │   │   ├── demand.py
│   │   │   ├── quality.py
│   │   │   └── common.py               # Shared schemas
│   │   │
│   │   ├── db/                         # Database clients
│   │   │   ├── __init__.py
│   │   │   ├── mongodb_client.py       # Motor async MongoDB client
│   │   │   └── redis_client.py         # Redis client
│   │   │
│   │   ├── core/                       # Core utilities
│   │   │   ├── __init__.py
│   │   │   ├── logger.py               # Logging configuration
│   │   │   ├── config.py               # Settings management
│   │   │   └── exceptions.py           # Custom exceptions
│   │   │
│   │   ├── utils/                      # Helper functions
│   │   │   ├── __init__.py
│   │   │   ├── validators.py           # Data validation
│   │   │   ├── distance.py             # Haversine distance calculation
│   │   │   ├── preprocessing.py        # Data preprocessing
│   │   │   └── metrics.py              # Model evaluation metrics
│   │   │
│   │   └── training/                   # Model training scripts
│   │       ├── __init__.py
│   │       ├── train_recommendation.py # Train recommendation model
│   │       ├── train_pricing.py        # Train price predictor
│   │       ├── train_demand.py         # Train demand forecaster
│   │       ├── train_quality.py        # Train quality classifier
│   │       ├── data_loader.py          # Load training data from MongoDB
│   │       ├── evaluator.py            # Model evaluation
│   │       └── pipeline.py             # Full training pipeline
│   │
│   ├── notebooks/                      # Jupyter notebooks
│   │   ├── 01_exploratory_analysis.ipynb   # EDA
│   │   ├── 02_feature_engineering.ipynb    # Feature creation
│   │   ├── 03_model_experiments.ipynb      # Model testing
│   │   └── 04_evaluation.ipynb             # Model evaluation
│   │
│   ├── models/                         # Trained model files (.pkl, .h5)
│   │   ├── recommendation/
│   │   │   ├── collaborative_v1.pkl
│   │   │   └── hybrid_v1.pkl
│   │   ├── pricing/
│   │   │   └── predictor_v1.pkl
│   │   ├── demand/
│   │   │   └── forecaster_v1.pkl
│   │   └── quality/
│   │       └── classifier_v1.h5
│   │
│   ├── data/                           # Training/testing data
│   │   ├── raw/                        # Raw data dumps
│   │   ├── processed/                  # Cleaned data
│   │   ├── features/                   # Engineered features
│   │   └── .gitkeep
│   │
│   ├── scripts/                        # Utility scripts
│   │   ├── preprocess_data.py          # Data preprocessing
│   │   ├── train_all_models.py         # Train all models at once
│   │   └── evaluate_models.py          # Batch evaluation
│   │
│   └── tests/                          # Python tests
│       ├── __init__.py
│       ├── test_api.py                 # API endpoint tests
│       ├── test_models.py              # Model unit tests
│       ├── test_services.py            # Service tests
│       └── conftest.py                 # PyTest configuration
│
├── mobile/                             # React Native (future phase)
│   ├── package.json
│   ├── README.md
│   └── .gitkeep
│
├── scripts/                            # Project-wide utility scripts
│   ├── setup.sh                        # Initial project setup
│   ├── install-deps.sh                 # Install all dependencies
│   ├── seed-db.js                      # Seed database with sample data
│   ├── migrate.js                      # Run database migrations
│   ├── deploy.sh                       # Deployment automation
│   ├── backup.sh                       # Database backup
│   └── test-all.sh                     # Run all tests (frontend + backend + ml)
│
├── docs/                               # Project documentation
│   ├── API.md                          # REST API documentation
│   ├── ARCHITECTURE.md                 # System architecture diagrams
│   ├── DATABASE.md                     # Database schema documentation
│   ├── ML_MODELS.md                    # ML model documentation
│   ├── DEPLOYMENT.md                   # Deployment guide
│   ├── CONTRIBUTING.md                 # How to contribute
│   ├── USER_GUIDE.md                   # End-user manual
│   └── TROUBLESHOOTING.md              # Common issues & fixes
│
└── .github/                            # GitHub-specific files
    ├── workflows/
    │   ├── ci.yml                      # Continuous integration pipeline
    │   ├── cd.yml                      # Continuous deployment
    │   ├── test-frontend.yml           # Frontend test automation
    │   ├── test-backend.yml            # Backend test automation
    │   └── test-ml.yml                 # ML service tests
    ├── ISSUE_TEMPLATE/
    │   ├── bug_report.md               # Bug report template
    │   ├── feature_request.md          # Feature request template
    │   └── ml_improvement.md           # ML model improvement template
    └── PULL_REQUEST_TEMPLATE.md        # PR template
```

---

## 📄 File Documentation

### Critical Files - What They Do

#### Frontend

| File Path | Purpose | Key Functions/Exports |
|-----------|---------|----------------------|
| `frontend/src/index.js` | Entry point - mounts React app to DOM | ReactDOM.render(), Redux Provider setup |
| `frontend/src/App.js` | Root component - routing & global providers | App component, routes, error boundary |
| `frontend/src/redux/store.js` | Redux store configuration | configureStore(), middleware setup |
| `frontend/src/services/api.js` | Axios HTTP client with interceptors | api instance, request/response interceptors |
| `frontend/src/components/recommendations/RecommendationCard.jsx` | Display ML-powered listing recommendations | RecommendationCard component |
| `frontend/src/redux/api/recommendationApi.js` | RTK Query API for ML recommendations | useGetRecommendationsQuery hook |
| `frontend/src/components/map/MapView.jsx` | Google Maps integration | MapView component, marker clustering |
| `frontend/src/components/listings/ListingForm.jsx` | Create/edit listing form | ListingForm component, validation |
| `frontend/src/pages/Dashboard.jsx` | User dashboard with stats | Dashboard page component |

#### Backend

| File Path | Purpose | Key Functions |
|-----------|---------|---------------|
| `backend/src/index.js` | Server entry point | Starts Express server, connects to DB |
| `backend/src/app.js` | Express app configuration | Middleware setup, route mounting |
| `backend/src/models/Listing.js` | Mongoose listing schema | Listing model, geospatial indexes |
| `backend/src/controllers/listing.controller.js` | Listing CRUD operations | createListing(), getListings(), getNearby() |
| `backend/src/services/recommendation.service.js` | ML service integration | getRecommendationsForBuyer(), notifyBuyersAboutNewListing() |
| `backend/src/services/ml.service.js` | HTTP client for ML API | callMLRecommendation(), callPricePrediction() |
| `backend/src/socket/handlers/message.handler.js` | Real-time chat via Socket.io | handleSendMessage(), handleTyping() |
| `backend/src/middlewares/auth.middleware.js` | JWT authentication | verifyToken(), checkRole() |
| `backend/src/services/payment.service.js` | Razorpay payment integration | createOrder(), verifyPayment() |

#### ML Service

| File Path | Purpose | Key Functions |
|-----------|---------|---------------|
| `ml-service/app/main.py` | FastAPI application | FastAPI app, startup/shutdown events |
| `ml-service/app/api/v1/recommendations.py` | Recommendation endpoints | get_listing_recommendations(), get_buyer_recommendations() |
| `ml-service/app/services/recommendation_service.py` | Core recommendation logic | recommend_listings(), recommend_buyers(), calculate_match_score() |
| `ml-service/app/models/recommendation/hybrid_model.py` | Hybrid ML model | HybridRecommendationModel class, predict() |
| `ml-service/app/training/train_recommendation.py` | Model training script | train_model(), evaluate_model() |
| `ml-service/app/utils/distance.py` | Geospatial utilities | haversine_distance() |

---

## 🚀 Installation

### Prerequisites
- **Node.js:** v18+ ([Download](https://nodejs.org/))
- **Python:** v3.9+ ([Download](https://www.python.org/))
- **MongoDB:** v6+ ([Download](https://www.mongodb.com/try/download/community))
- **Redis:** v7+ ([Download](https://redis.io/download))
- **Docker & Docker Compose** (optional but recommended)

### Quick Start with Docker

```bash
# 1. Clone the repository
git clone https://github.com/yourorg/circular-economy-marketplace.git
cd circular-economy-marketplace

# 2. Copy environment files
cp frontend/.env.example frontend/.env
cp backend/.env.example backend/.env
cp ml-service/.env.example ml-service/.env

# 3. Start all services
docker-compose up -d

# 4. Access the application
# Frontend: http://localhost:3000
# Backend API: http://localhost:5000
# ML Service: http://localhost:8000
```

### Manual Installation

#### 1. Install Frontend
```bash
cd frontend
npm install
cp .env.example .env

# Edit .env and set:
# REACT_APP_API_URL=http://localhost:5000/api/v1
# REACT_APP_ML_URL=http://localhost:8000

npm start  # Runs on http://localhost:3000
```

#### 2. Install Backend
```bash
cd backend
npm install
cp .env.example .env

# Edit .env and set:
# MONGODB_URI=mongodb://localhost:27017/circular-economy
# REDIS_URL=redis://localhost:6379
# JWT_SECRET=your_secret_key
# ML_SERVICE_URL=http://localhost:8000
# AWS_ACCESS_KEY_ID=your_aws_key
# AWS_SECRET_ACCESS_KEY=your_aws_secret
# TWILIO_ACCOUNT_SID=your_twilio_sid
# RAZORPAY_KEY_ID=your_razorpay_key

npm run dev  # Runs on http://localhost:5000
```

#### 3. Install ML Service
```bash
cd ml-service
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

pip install -r requirements.txt
cp .env.example .env

# Edit .env and set:
# MONGODB_URI=mongodb://localhost:27017/circular-economy
# REDIS_URL=redis://localhost:6379

uvicorn app.main:app --reload  # Runs on http://localhost:8000
```

#### 4. Seed Database
```bash
cd scripts
node seed-db.js
```

---

## 💻 Development

### Frontend Development
```bash
cd frontend
npm start           # Start dev server
npm test            # Run tests
npm run build       # Production build
npm run lint        # ESLint
npm run format      # Prettier
```

### Backend Development
```bash
cd backend
npm run dev         # Start with nodemon
npm test            # Run Jest tests
npm run test:watch  # Watch mode
npm run lint        # ESLint
```

### ML Service Development
```bash
cd ml-service
uvicorn app.main:app --reload   # Auto-reload on changes
pytest                          # Run tests
pytest --cov                    # With coverage
python -m app.training.train_recommendation  # Train model
```

### Code Standards
- **React:** Functional components with hooks (NO class components)
- **JavaScript:** ES6+ syntax, NO TypeScript
- **Styling:** CSS-in-JS with MUI + custom CSS
- **File naming:** PascalCase for components, camelCase for utilities
- **Testing:** Jest + React Testing Library (80%+ coverage target)

---

## 📚 API Documentation

### Base URLs
```
Frontend:   http://localhost:3000
Backend:    http://localhost:5000/api/v1
ML Service: http://localhost:8000/ml
```

### Key Backend Endpoints

#### Authentication
```
POST   /api/v1/auth/register          # Register new user
POST   /api/v1/auth/login             # Login with email/phone + password
POST   /api/v1/auth/logout            # Logout (invalidate token)
POST   /api/v1/auth/refresh-token     # Refresh JWT token
POST   /api/v1/auth/verify-otp        # Verify OTP for phone
```

#### Listings
```
GET    /api/v1/listings                       # Get all listings (with filters)
GET    /api/v1/listings/:id                   # Get single listing
POST   /api/v1/listings                       # Create new listing
PUT    /api/v1/listings/:id                   # Update listing
DELETE /api/v1/listings/:id                   # Delete listing
GET    /api/v1/listings/nearby?lat=&lng=&radius=  # Get nearby listings
GET    /api/v1/listings/my-listings           # Get user's own listings
```

#### Recommendations (Uber-like)
```
GET    /api/v1/recommendations?lat=&lng=      # Get personalized recommendations
POST   /api/v1/recommendations/track          # Track recommendation click
POST   /api/v1/recommendations/refresh        # Refresh recommendations
```

#### Transactions
```
POST   /api/v1/transactions/quote             # Request quote
POST   /api/v1/transactions/accept            # Accept quote
POST   /api/v1/transactions/order             # Place order
GET    /api/v1/transactions/:id               # Get transaction details
GET    /api/v1/transactions                   # Get user transactions
```

### ML Service Endpoints

```
POST   /ml/recommend/listings                 # Get top N listing recommendations
       Request: { buyer_id, location: {lat, lng}, preferences, limit }
       Response: [{ listing_id, title, match_score, distance, ... }]

POST   /ml/recommend/buyers                   # Get potential buyers for listing
       Request: { listing_id, listing_data, radius_km }
       Response: [{ buyer_id, name, match_score, distance, ... }]

POST   /ml/predict/price                      # Predict fair price for material
       Request: { material_type, quality_grade, quantity, location }
       Response: { predicted_price, confidence, price_range }

POST   /ml/analyze/demand                     # Forecast demand for material
       Request: { material_type, timeframe }
       Response: { forecast, trend, seasonality }

GET    /ml/health                             # Health check
       Response: { status: "healthy", version: "1.0" }
```

Full API docs: See `docs/API.md`

---

## 🤖 ML Integration

### How ML Powers the Platform

#### 1. **Uber-like Buyer Recommendations** 🎯
When a buyer opens the app:
1. **Get Location:** GPS coordinates
2. **Fetch Profile:** Purchase history, preferences (materials, price range, quality)
3. **Call ML API:** POST /ml/recommend/listings
4. **ML Model Scores** all active listings based on:
   - **Location Proximity** (30% weight): Closer = better
   - **ML Prediction** (30%): Collaborative + Content-based filtering
   - **Price Fit** (20%): Within buyer's budget
   - **Quality Match** (15%): Preferred quality grade
   - **Seller Reliability** (10%): Seller rating & history
5. **Return Top 10** listings sorted by match score
6. **Display** in `RecommendationList` component

#### 2. **Push Notifications for New Listings** 📲
When a seller creates a listing:
1. **New Listing Event:** Triggers recommendation job
2. **ML Identifies Buyers:** POST /ml/recommend/buyers
3. **Score Potential Buyers** based on:
   - Distance from listing
   - Historical interest in material type
   - Purchase frequency
4. **Send Push Notifications** to top 20 buyers (match score > 0.7)
5. **SMS/WhatsApp** for users in low-connectivity areas

#### 3. **Dynamic Pricing** 💰
- **Price Prediction Model:** Regression on historical transactions
- **Inputs:** Material type, quality, quantity, location, market demand
- **Output:** Fair price estimate with confidence interval
- **Usage:** Suggest price when creating listing

#### 4. **Demand Forecasting** 📈
- **LSTM Time-Series Model:** Predicts future demand for materials
- **Inputs:** Historical transaction data, seasonal patterns
- **Output:** 30-day demand forecast
- **Usage:** Help sellers time their listings, manufacturers plan sourcing

### Model Training Pipeline
```bash
# 1. Collect data from MongoDB transactions
python ml-service/app/training/data_loader.py

# 2. Engineer features
python ml-service/app/training/feature_engineering.py

# 3. Train all models
python ml-service/scripts/train_all_models.py

# 4. Evaluate models
python ml-service/scripts/evaluate_models.py

# 5. Deploy new model version
# Models are automatically versioned and loaded via model_registry.py
```

### Model Performance Targets
- **Recommendation Precision@10:** > 0.65
- **Click-Through Rate (CTR):** > 15%
- **Conversion Rate:** > 5%
- **Inference Time:** < 100ms

---

## 👨‍💻 Contributing

We welcome contributions! Please see `docs/CONTRIBUTING.md` for guidelines.

### Development Workflow
1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Make changes and test thoroughly
4. Commit: `git commit -m "Add your feature"`
5. Push: `git push origin feature/your-feature`
6. Open a Pull Request

### Coding Standards
- Follow existing code style
- Write tests for new features (80%+ coverage)
- Document all public APIs
- Use meaningful commit messages

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 📞 Support

- **Documentation:** [docs/](docs/)
- **Issues:** [GitHub Issues](https://github.com/yourorg/circular-economy-marketplace/issues)
- **Email:** support@circulareconomy.com

---

## 🙏 Acknowledgments

- India's waste workers and recyclers
- Open-source community
- ML libraries: scikit-learn, TensorFlow
- MERN stack community

---

## 📊 Project Metrics

### Current Status (as of Jan 2026)
- **Phase:** MVP Development (Month 1)
- **Completion:** 0% (project setup complete)
- **Team Size:** TBD
- **Target Launch:** Q2 2026

### Success Metrics
- **Users:** 10,000+ in first 6 months
- **Listings:** 50,000+ materials listed
- **Transactions:** $1M+ GMV in Year 1
- **Impact:** 100,000+ tons of waste diverted from landfills

---

**Built with ❤️ for a sustainable future 🌍♻️**
