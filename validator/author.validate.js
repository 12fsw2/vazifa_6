const Joi = require("joi");

const authorValidator = (data) => {
  const schema = Joi.object({
    fullName: Joi.string().min(3).max(100).pattern(new RegExp(/^[a-zA-Z\s]+$/)).required(),

    birthDate: Joi.date().required(),

    deathDate: Joi.date().allow(null),

    period: Joi.string().required(),

    bio: Joi.string().min(10).required(),

    work: Joi.string().required(),

    imageUrl: Joi.string().uri().required()
  });

  return schema.validate(data, { abortEarly: false });
};

module.exports = authorValidator
