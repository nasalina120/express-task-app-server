const yup = require('yup');

module.exports = CREATE_TASK_VALIDATION_SCHEMA = yup.object({
  body: yup.string().trim().min(2).max(200).required(),
  deadline: yup.date().min(new Date()),
  isDone: yup.boolean(),
});
