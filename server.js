const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const DB_FILE = path.join(__dirname, 'database.json');

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(__dirname)); // Serve static files

// Initial Data
const initialData = {
  users: [
    { id: 'admin', username: 'admin', password: 'password123', role: 'admin', name: 'System Admin' },
    ...Array.from({ length: 10 }, (_, i) => ({
      id: `shop${i + 1}`,
      username: `shop${i + 1}`,
      password: `pass${i + 1}`,
      role: 'owner',
      name: `Shop Owner ${i + 1}`
    }))
  ],
  orders: []
};

// Ensure database exists
if (!fs.existsSync(DB_FILE)) {
  fs.writeFileSync(DB_FILE, JSON.stringify(initialData, null, 2));
}

function readDB() {
  return JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
}

function writeDB(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

// --- API Endpoints ---

// Login
app.post('/api/login', (req, { body }, res) => {
  const { username, password } = body;
  const db = readDB();
  const user = db.users.find(u => u.username === username && u.password === password);
  
  if (user) {
    res.json({ success: true, user });
  } else {
    res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
});

// Submit Order
app.post('/api/orders', (req, { body }, res) => {
  const db = readDB();
  const newOrder = {
    ...body,
    id: 'ORD-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
    date: new Date().toLocaleString(),
    status: 'Pending'
  };
  db.orders.push(newOrder);
  writeDB(db);
  res.json({ success: true, order: newOrder });
});

// Get Orders
app.get('/api/orders', (req, res) => {
  const { userId, role } = req.query;
  const db = readDB();
  
  if (role === 'admin') {
    res.json(db.orders);
  } else {
    res.json(db.orders.filter(o => o.userId === userId));
  }
});

// Update Order Status (Admin)
app.patch('/api/orders/:id', (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const db = readDB();
  const order = db.orders.find(o => o.id === id);
  if (order) {
    order.status = status;
    writeDB(db);
    res.json({ success: true });
  } else {
    res.status(404).json({ success: false, message: 'Order not found' });
  }
});

app.listen(PORT, () => {
  console.log(`SupplyLink Backend running at http://localhost:${PORT}`);
});
