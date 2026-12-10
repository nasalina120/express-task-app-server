const express = require('express');
const { tasksController } = require('./controllers');

const app = express();
app.use(express.json());

app.get('/tasks', tasksController.getTasksController);

module.exports = app;
