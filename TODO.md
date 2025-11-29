# Backend Integration TODO (Node.js)

## Backend Setup
- [ ] Remove Django directories (photoapp/, rooms/, venv/)
- [ ] Update backend/package.json with dependencies (express, multer, cors, uuid)
- [ ] Create backend/server.js with Express server and API endpoints
- [ ] Create backend/uploads/ directory for photo storage

## API Endpoints
- [ ] GET /api/rooms/:roomKey - Get photos for a room
- [ ] POST /api/rooms/:roomKey/upload - Upload photos to a room
- [ ] Room creation logic (auto-create if doesn't exist)

## Frontend Updates
- [ ] Create src/lib/api.ts for API service functions
- [ ] Update RoomPage.tsx to use API calls instead of dummy data
- [ ] Handle file uploads from frontend to backend
- [ ] Update error handling

## Testing
- [ ] Install Node.js dependencies in backend/
- [ ] Run backend server (node server.js)
- [ ] Test API endpoints
- [ ] Run both frontend and backend together
