const { TasksDB } = require('../models');

module.exports.getTasksController = (req, res) => {
  const tasks = TasksDB.getTasks();
  res.status(200).send(tasks);
};
