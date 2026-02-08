# Backend API Integration Guide

## Overview
The frontend is now fully integrated with the backend API using Axios. All HTTP requests go through a centralized API service with proper error handling and authentication.

## API Configuration

### Base URL
```
http://localhost:5000/api
```

### Axios Instance
Located in `src/services/api.js`

**Features:**
- Automatic token injection from localStorage
- Request/response interceptors
- Automatic 401 error handling
- Content-Type set to application/json

## API Endpoints

### Authentication Endpoints
```javascript
POST /auth/login
- Body: { email, password }
- Returns: { token, user }

POST /auth/logout
- Requires: Authorization header

POST /auth/register
- Body: { email, password, name, ... }
- Returns: { token, user }

GET /auth/me
- Requires: Authorization header
- Returns: { user }
```

### Asset Management Endpoints
```javascript
GET /assets
- Query params: filters (optional)
- Returns: { assets: [...] }

GET /assets/:id
- Returns: { asset }

POST /assets
- Body: { name, type, location, ... }
- Returns: { asset }

PUT /assets/:id
- Body: { updated fields }
- Returns: { asset }

DELETE /assets/:id
- Returns: { message }

GET /assets/search?query=...
- Returns: { assets: [...] }

GET /assets/stats/summary
- Returns: { stats }
```

### Dashboard Endpoints
```javascript
GET /dashboard/stats
- Returns: {
    stats: {
      totalAssets,
      inTransit,
      delivered,
      pending
    }
  }

GET /dashboard/activity?limit=10
- Returns: { activities: [...] }

GET /dashboard/metrics
- Returns: { metrics }
```

### Order Endpoints
```javascript
GET /orders
GET /orders/:id
POST /orders
PUT /orders/:id
DELETE /orders/:id
GET /orders/:id/track
```

### Shipment Endpoints
```javascript
GET /shipments
GET /shipments/:id
POST /shipments
PUT /shipments/:id
DELETE /shipments/:id
GET /shipments/:id/track
```

### Report Endpoints
```javascript
GET /reports/inventory?params...
GET /reports/shipment?params...
GET /reports/performance?params...
POST /reports/custom
- Body: { reportConfig }
```

## Usage Examples

### Login
```javascript
import { authAPI } from '../services/api';

const handleLogin = async (email, password) => {
  try {
    const response = await authAPI.login(email, password);
    localStorage.setItem('authToken', response.data.token);
    // Handle success
  } catch (error) {
    console.error('Login failed:', error.response.data.message);
  }
};
```

### Fetch Assets
```javascript
import { assetAPI } from '../services/api';

useEffect(() => {
  const fetchAssets = async () => {
    try {
      const response = await assetAPI.getAllAssets();
      setAssets(response.data.assets);
    } catch (error) {
      console.error('Error fetching assets:', error);
    }
  };
  fetchAssets();
}, []);
```

### Search Assets
```javascript
const handleSearch = async (searchTerm) => {
  try {
    const response = await assetAPI.searchAssets(searchTerm);
    setAssets(response.data.assets);
  } catch (error) {
    console.error('Search failed:', error);
  }
};
```

### Delete Asset
```javascript
const handleDelete = async (assetId) => {
  try {
    await assetAPI.deleteAsset(assetId);
    setAssets(assets.filter(a => a.id !== assetId));
  } catch (error) {
    console.error('Delete failed:', error);
  }
};
```

### Fetch Dashboard Stats
```javascript
import { dashboardAPI } from '../services/api';

useEffect(() => {
  const fetchStats = async () => {
    try {
      const response = await dashboardAPI.getDashboardStats();
      setStats(response.data.stats);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };
  fetchStats();
}, []);
```

## Error Handling

The API client automatically handles:
- **401 Errors**: Clears token and redirects to home
- **Network Errors**: Returns error object with response status
- **Validation Errors**: Returns error.response.data.message

### Custom Error Handling
```javascript
try {
  const response = await assetAPI.getAllAssets();
  // Success
} catch (error) {
  if (error.response?.status === 401) {
    // Handle unauthorized
  } else if (error.response?.status === 400) {
    // Handle validation error
    console.error(error.response.data.message);
  } else {
    // Handle network error
    console.error('Network error');
  }
}
```

## Authentication

### Token Storage
- Token is stored in `localStorage` as `authToken`
- Token is automatically included in all requests via interceptor
- Token is cleared on 401 response

### Protected Routes
All API endpoints except `/auth/login` and `/auth/register` require the `Authorization` header with a valid token.

## Components Using API Integration

### Home Component
- Fetches dashboard stats on mount
- Fetches recent activities
- Displays loading and error states

### Assets Component
- Fetches all assets on mount
- Implements search functionality
- Implements delete functionality

### Login Component
- Calls auth API to login
- Stores token on successful login
- Displays error messages

## Frontend Error Recovery

If the backend is unavailable:
1. **Login**: Shows user-friendly error message
2. **Assets**: Falls back to default data and continues
3. **Dashboard**: Falls back to default stats and continues

This ensures the app remains usable even if backend is temporarily down.

## Backend Setup Required

Your backend needs to provide these endpoints at `http://localhost:5000/api`:

1. **Auth endpoints** for login/logout
2. **Asset management endpoints** for CRUD operations
3. **Dashboard endpoints** for stats and activities
4. **Order/Shipment endpoints** for tracking
5. **Report endpoints** for analytics

See your backend documentation for implementation details.

## Troubleshooting

### CORS Errors
Make sure backend has CORS enabled for `http://localhost:3000`

### 404 on API calls
Check that:
- Backend is running on port 5000
- Endpoints match the documented URLs
- Base URL in api.js is correct

### Token Issues
- Clear localStorage and re-login
- Check token format (should be JWT)
- Verify token is being sent in Authorization header

## Future Enhancements
- Add request caching
- Implement retry logic for failed requests
- Add request queuing
- Add real-time WebSocket support
- Add request/response logging in development
