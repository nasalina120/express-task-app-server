const express = require('express');
const { tasksController } = require('./controllers');
const { errorHandler, validate } = require('./middleware');

const app = express();
app.use(express.json());

app.get('/tasks', tasksController.getTasksController);
app.get('/tasks/:id', tasksController.getTaskByIDController);

app.post(
  '/tasks',
  validate.validateTaskOnCreate,
  tasksController.updateTaskByIDController
);

app.patch(
  '/tasks/:id',
  validate.validateTaskUpdate,
  tasksController.updateTaskByIDController
);

app.delete('/tasks/:id', tasksController.deleteTaskByIDController);

app.use(errorHandler.validationErrorHandler, errorHandler.errorHandler);
module.exports = app;
