# BhuExpert

A full-stack property search application with nearby amenities powered by Google Maps.

## Tech Stack

### Backend
- Node.js
- Express.js
- TypeScript
- MongoDB (via Mongoose)
- Redis (optional, for caching)
- Google Maps API (Places, Distance Matrix)
- dotenv

### Frontend
- React
- Vite
- Tailwind CSS

## API Endpoints

### Property Search
- `GET /api/properties/search`
  - Query params:
    - `city`: string
    - `minPrice`: number
    - `maxPrice`: number
    - `propertyType`: string
    - `minBedrooms`: number
    - `sortBy`: `price_asc` | `price_desc` | `date_asc` | `date_desc`
    - `page`: number (default: 1)
    - `limit`: number (default: 10)
  - Returns: paginated list of properties

### Nearby Amenities
- `GET /api/properties/:id/nearby-amenities`
  - Query params:
    - `types`: comma-separated amenity types (e.g. `school,hospital,restaurant`)
    - `radius`: search radius in meters (default: 2000)
    - `limit`: max results per type (default: 5)
  - Returns: amenities grouped by type near the property

## Environment Variables

- Backend:
  - `PORT`
  - `MONGO_URI`
  - `GOOGLE_MAPS_API`
  - `REDIS_URL` (optional)
- Frontend:
  - `VITE_BACKEND_URL`
  - `VITE_GOOGLE_MAPS_API`

## Setup

1. Clone the repo.
2. Add `.env` files in `backend/` and `frontend/` (see sample in repo).
3. Install dependencies:
   - `cd backend && npm install`
   - `cd frontend && npm install`
4. Seed database (optional): `npm run seed` in backend.
5. Start backend: `npm run dev` in backend.
6. Start frontend: `npm run dev` in