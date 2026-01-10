require('dotenv').config();
const express = require('express');
const app = express();

const userRoutes = require('./routes/users');
const todoRoutes = require('./routes/todos');
const categoryRoutes = require('./routes/category');
const swagger = require('./swagger/swagger');

app.use(express.json());

app.use('/users', userRoutes);
app.use('/todos', todoRoutes);
app.use('/category', categoryRoutes);

swagger(app);

module.exports = app;
