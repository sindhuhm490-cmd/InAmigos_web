const express = require('express');
const cors    = require('cors');
const fs      = require('fs');
const path    = require('path');

const app  = express();
const PORT = 3000;
const DATA_DIR = path.join(__dirname, 'data');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR);

const DONORS_FILE     = path.join(DATA_DIR, 'donors.json');
const VOLUNTEERS_FILE = path.join(DATA_DIR, 'volunteers.json');

// Initialise files if missing
if (!fs.existsSync(DONORS_FILE))     fs.writeFileSync(DONORS_FILE,     '[]');
if (!fs.existsSync(VOLUNTEERS_FILE)) fs.writeFileSync(VOLUNTEERS_FILE, '[]');

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname)); // serves index.html and admin.html

// ── Helpers ──
function readJSON(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}
function writeJSON(file, data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
}

// ── Donation endpoints ──
app.post('/api/donate', (req, res) => {
  const { name, email, amount, message } = req.body;
  if (!name || !email || !amount) {
    return res.status(400).json({ error: 'Name, email and amount are required.' });
  }
  const donors = readJSON(DONORS_FILE);
  const entry  = {
    id:        Date.now(),
    name:      name.trim(),
    email:     email.trim(),
    amount:    parseFloat(amount),
    message:   (message || '').trim(),
    createdAt: new Date().toISOString()
  };
  donors.push(entry);
  writeJSON(DONORS_FILE, donors);
  res.json({ success: true, entry });
});

app.get('/api/donors', (req, res) => {
  res.json(readJSON(DONORS_FILE));
});

// ── Volunteer endpoints ──
app.post('/api/volunteer', (req, res) => {
  const { name, email, phone, role, availability } = req.body;
  if (!name || !email || !role) {
    return res.status(400).json({ error: 'Name, email and role are required.' });
  }
  const volunteers = readJSON(VOLUNTEERS_FILE);
  const entry = {
    id:           Date.now(),
    name:         name.trim(),
    email:        email.trim(),
    phone:        (phone || '').trim(),
    role:         role.trim(),
    availability: (availability || '').trim(),
    createdAt:    new Date().toISOString()
  };
  volunteers.push(entry);
  writeJSON(VOLUNTEERS_FILE, volunteers);
  res.json({ success: true, entry });
});

app.get('/api/volunteers', (req, res) => {
  res.json(readJSON(VOLUNTEERS_FILE));
});

// ── Clean URL for admin dashboard ──
app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, 'admin.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  // Get local IP for sharing on the same network
  const { networkInterfaces } = require('os');
  const nets = networkInterfaces();
  let localIP = 'localhost';
  for (const iface of Object.values(nets)) {
    for (const net of iface) {
      if (net.family === 'IPv4' && !net.internal) { localIP = net.address; break; }
    }
  }
  console.log(`Local:   http://localhost:${PORT}`);
  console.log(`Network: http://${localIP}:${PORT}  (share this with others on the same WiFi)`);
  console.log(`Admin:   http://${localIP}:${PORT}/admin`);
});
