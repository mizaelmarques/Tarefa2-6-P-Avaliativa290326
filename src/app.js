const express = require('express');
const userRoutes = require('./routes/index');
const carRoutes = require('./routes/carRoutes');
const logger = require('./middlewares/logger');

const app = express();


app.use(express.json());


app.use(logger);


app.use(userRoutes);


app.use(carRoutes)

module.exports = app;