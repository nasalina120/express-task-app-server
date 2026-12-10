const createError = require('http-errors');
const { TasksDB } = require('../models');

module.exports.getTasksController = (req, res) => {
  const tasks = TasksDB.getTasks();
  res.status(200).send(tasks);
};

module.exports.createTasksController = (req, res) => {
  const { body } = req;
  const tasks = TasksDB.createTasks(body);
  res.status(201).send(tasks);
};

module.exports.getTaskByIDController = (req, res, next) => {
  const { id } = req.params;
  const foundTask = TasksDB.getTaskByID(id);
  if (foundTask) {
    return res.status(200).send(foundTask);
  }
  next(createError(404, 'Task not found'));
};
