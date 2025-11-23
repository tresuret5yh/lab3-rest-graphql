const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./swagger.json');

const app = express();
app.use(express.json());

// In-memory users
const users = [
  { id: 1, username: 'user1', password: 'pass1' }
];

// Login endpoint
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username && u.password === password);
  if (user) {
    res.json({ token: `fake-jwt-for-${user.id}` });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

// Swagger docs
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.listen(4001, () => console.log('Auth service running on http://localhost:4001'));