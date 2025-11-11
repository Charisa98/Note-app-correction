const Joi = require("joi");

const createSchema = Joi.object({
  title: Joi.string().min(5).required().messages({
    "string.base": "Title must be a string.",
    "string.empty": "Title must be a non-empty string.",
    "string.min": "Title must be at least 5 characters long.",
    "any.required": "Title is required.",
  }),
  content: Joi.string().min(5).required().messages({
    "string.base": "Content must be a string.",
    "string.empty": "Content must not be empty.",
    "string.min": "Content must be at least 5 characters long.",
    "any.required": "Content is required.",
  }),
  tags: Joi.array()
    .items(
      Joi.string().min(1).messages({
        "string.base": "Each tag must be a string.",
        "string.min": "Tags cannot be empty strings.",
      })
    )
    .optional()
    .messages({
      "array.base": "Tags must be an array of strings.",
    }),
});

const updateSchema = Joi.object({
  title: Joi.string().min(5).messages({
    "string.base": "Title must be a string.",
    "string.empty": "Title must be a non-empty string.",
    "string.min": "Title must be at least 5 characters long if provided.",
  }),
  content: Joi.string().min(5).messages({
    "string.base": "Content must be a string.",
    "string.empty": "Content must not be empty.",
    "string.min": "Content must be at least 5 characters long if provided.",
  }),
  tags: Joi.array()
    .items(
      Joi.string().min(1).messages({
        "string.base": "Each tag must be a string.",
        "string.min": "Tags cannot be empty strings.",
      })
    )
    .messages({
      "array.base": "Tags must be an array of strings.",
    }),
})
  .min(1)
  .messages({
    "object.min":
      "At least one of title, content, or tags must be provided for update.",
  });

module.exports = (req, res, next) => {
  const schema = req.method === "POST" ? createSchema : updateSchema;
  const { error } = schema.validate(req.body, { abortEarly: false });

  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }

  next();
};
