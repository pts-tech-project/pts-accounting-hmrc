const express = require('express');
const app = express();
const healthRoutes = require('./routes/healthRoutes');
const restaurantRoutes = require('./routes/restaurantRoutes');
const {
    notFoundHandler,
    errorHandler
} = require("./middleware/errorMiddleware");


app.use(express.json());

app.use('/api/health', healthRoutes);
app.use('/api/restaurants', restaurantRoutes);
app.use(notFoundHandler);
app.use(errorHandler);


module.exports = app;
