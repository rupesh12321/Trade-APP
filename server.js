const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Default route: Sabse pehle login page khulega
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'login.html'));
});

// Service Worker route with full root scope header
app.get('/sw.js', (req, res) => {
  res.setHeader('Content-Type', 'application/javascript');
  res.setHeader('Service-Worker-Allowed', '/');
  res.sendFile(path.join(__dirname, 'public', 'sw.js'));
});

// Explicit manifest route
app.get('/manifest.json', (req, res) => {
  res.setHeader('Content-Type', 'application/manifest+json');
  res.sendFile(path.join(__dirname, 'public', 'manifest.json'));
});

app.use(express.static(path.join(__dirname, 'public')));

// Login Verification API
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;

  if (email === 'rupesharma066@gmail.com' && password === 'rupesh0666') {
    res.json({
      success: true,
      user: {
        name: 'Rupesh Ramavtar Sharma',
        email: 'rupesharma066@gmail.com',
        accountId: 'FX-8849201',
        accountType: 'Pro ECN Live',
        leverage: '1:500',
        balance: 10000.00
      }
    });
  } else {
    res.status(401).json({ success: false, message: 'Galat Email ya Password hai bro!' });
  }
});

app.listen(PORT, () => {
  console.log(`Server chalu ho gaya: http://localhost:${PORT}`);
});
