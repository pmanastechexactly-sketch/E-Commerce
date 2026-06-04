// server.js
const path = require('path');
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const connectDB = require('./src/config/db'); // Ensure this file exists
// Add this import near the top of server.js
const userRoutes = require('./src/routes/userRoutes');
const productRoutes = require('./src/routes/productRoutes');

dotenv.config();
connectDB();

const app = express();

// Middleware
app.use(helmet()); // Sets secure HTTP headers [cite: 59]
app.use(cors());
app.use(morgan('dev')); // Request logging [cite: 39]
app.use(express.json()); // Body parser
// Add this line after your other middleware (app.use)
app.use('/api/users', userRoutes);
app.use('/api/products', productRoutes);

app.use('/uploads', express.static(path.join(__dirname, '/uploads')));

// Basic Route
app.get('/', (req, res) => {
    res.send('API is running...');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));