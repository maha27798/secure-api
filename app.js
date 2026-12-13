require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const logger = require('./logger');

const app = express();

// Security middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Request logging
app.use((req, res, next) => {
    logger.info(`Request: ${req.method} ${req.url}`);
    next();
});

// Routes
const userRoutes = require('./userRoutes');
app.use('/api', userRoutes);

// Default route
app.get('/', (req, res) => {
    res.send("Server is running...");
});

app.listen(3000, () => {
    logger.info("Server running on port 3000");
    console.log("Server running on port 3000");
});