const express = require('express');
const app = express();
app.use(express.json());

const orders = [
  { id: 1, userId: 1, productIds: [1, 2], status: 'completed' },
  { id: 2, userId: 1, productIds: [2], status: 'pending' }
];

app.get('/orders/:userId', (req, res) => {
  const userId = parseInt(req.params.userId);
  const userOrders = orders.filter(o => o.userId === userId);
  res.json(userOrders);
});

app.get('/order/:orderId', (req, res) => {
  const order = orders.find(o => o.id == req.params.orderId);
  res.json(order || { error: 'Order not found' });
});

app.listen(4003, () => console.log('Order service running on http://localhost:4003'));