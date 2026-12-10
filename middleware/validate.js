const {
  CREATE_TASK_VALIDATION_SCHEMA,
  UPDATE_TASK_VALIDATION_SCHEMA,
} = require('../utils/validationSchemas');

const validateTask = schema => async (req, res, next) => {
  const { body } = req;
  try {
    const validatedTask = await schema.validate(body);
    req.body = validatedTask;
    next();
  } catch (err) {
    next(err);
  }
};

module.exports.validateTaskOnCreate = validateTask(
  CREATE_TASK_VALIDATION_SCHEMA
);

module.exports.validateTaskUpdate = validateTask(UPDATE_TASK_VALIDATION_SCHEMA);
