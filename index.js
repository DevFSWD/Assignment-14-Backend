require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

let port = 2000;

const app = express();
app.use(cors());
app.use(express.json());

connectDB();

app.use('/api/auth', require('./routes/auth'));
app.use('/api/customers', require('./routes/customers'));

app.listen(port, () => {
  console.log(`🚀 Server running on http://localhost:${port}`);
});