const createError = require('http-errors');
const { TasksDB } = require('../models');

module.exports.getTasksController = (req, res) => {
  const tasks = TasksDB.getTasks();
  res.status(200).send(tasks);
};

module.exports.createTasksController = (req, res) => {
  const { body } = req;
  const createdTask = TasksDB.createTasks(body);
  res.status(201).send(createdTask);
};

module.exports.getTaskByIDController = (req, res, next) => {
  const { id } = req.params;
  const foundTask = TasksDB.getTaskByID(id);
  if (foundTask) {
    return res.status(200).send(foundTask);
  }
  next(createError(404, 'Task not found'));
};

module.exports.updateTaskByIDController = (req, res, next) => {
  const {
    params: { id },
    body,
  } = req;
  const updateTask = TasksDB.updateTaskByID(id, body);
  if (updateTask) {
    return res.status(200).send(updateTask);
  }
  next(createError(404, 'Task not found'));
};

module.exports.deleteTaskByIDController = (req, res, next) => {
  const { id } = req.params;
  const deleteTask = TasksDB.deleteTaskByID(id);
  if (deleteTask) {
    return res.status(204).send();
  }
  next(createError(404, 'Task not found'));
};
