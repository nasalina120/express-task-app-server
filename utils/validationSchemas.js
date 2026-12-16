const yup = require('yup');

const BODY_VALIDATION_SCHEMA = yup.string().trim().min(2).max(200);
const DEADLINE = yup
  .date()
  .test(
    'is-future-date',
    '${path} must be in the future',
    value => !value || value >= new Date()
  );
const IS_DONE = yup.boolean();

module.exports.CREATE_TASK_VALIDATION_SCHEMA = yup.object({
  body: BODY_VALIDATION_SCHEMA.required(),
  deadline: DEADLINE,
  isDone: IS_DONE,
});

module.exports.UPDATE_TASK_VALIDATION_SCHEMA = yup.object({
  body: BODY_VALIDATION_SCHEMA,
  deadline: DEADLINE,
  isDone: IS_DONE,
});
