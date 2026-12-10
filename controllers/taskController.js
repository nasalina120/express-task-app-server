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
