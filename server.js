const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.json());

// Default route: Sabse pehle login page khulega
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'login.html'));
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