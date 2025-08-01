const Joi = require("joi");

const TodoPayloadSchema = Joi.object({
  title: Joi.string().required(),
  body: Joi.string().required(),
});

const TodoUpdatePayloadSchema = Joi.object({
  title: Joi.string().required(),
  body: Joi.string().required(),
  completed: Joi.boolean().required(),
});

module.exports = { TodoPayloadSchema, TodoUpdatePayloadSchema };
