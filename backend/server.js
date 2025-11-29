const express = require('express');
const multer = require('multer');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// In-memory storage for rooms and photos
const rooms = {};

// Load existing photos from uploads directory on startup
function loadExistingPhotos() {
  if (!fs.existsSync(uploadsDir)) return;

  const roomDirs = fs.readdirSync(uploadsDir);
  roomDirs.forEach(roomKey => {
    const roomDir = path.join(uploadsDir, roomKey);
    if (fs.statSync(roomDir).isDirectory()) {
      const files = fs.readdirSync(roomDir);
      rooms[roomKey] = files.map(filename => ({
        id: uuidv4(),
        url: `http://localhost:3000/uploads/${roomKey}/${filename}`,
        filename: filename.split('-').slice(1).join('-'), // Remove UUID prefix
        uploadedBy: 'Anonymous',
        uploadedAt: new Date().toISOString()
      }));
    }
  });
}

loadExistingPhotos();

// Multer configuration for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const roomKey = req.params.roomKey;
    const roomDir = path.join(uploadsDir, roomKey);
    if (!fs.existsSync(roomDir)) {
      fs.mkdirSync(roomDir, { recursive: true });
    }
    cb(null, roomDir);
  },
  filename: (req, file, cb) => {
    const uniqueName = uuidv4() + path.extname(file.originalname);
    cb(null, uniqueName);
  }
});

const upload = multer({ storage });

// Routes

// GET /api/rooms/:roomKey - Get photos for a room
app.get('/api/rooms/:roomKey', (req, res) => {
  const { roomKey } = req.params;

  if (!rooms[roomKey]) {
    rooms[roomKey] = [];
  }

  res.json(rooms[roomKey]);
});

// POST /api/rooms/:roomKey/upload - Upload photos to a room
app.post('/api/rooms/:roomKey/upload', upload.array('photos', 10), (req, res) => {
  const { roomKey } = req.params;
  const uploadedBy = req.body.uploadedBy || 'Anonymous';

  if (!rooms[roomKey]) {
    rooms[roomKey] = [];
  }

  const newPhotos = req.files.map(file => ({
    id: uuidv4(),
    url: `http://localhost:3000/uploads/${roomKey}/${file.filename}`,
    filename: file.originalname,
    uploadedBy,
    uploadedAt: new Date().toISOString()
  }));

  rooms[roomKey].push(...newPhotos);

  res.json(newPhotos);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
