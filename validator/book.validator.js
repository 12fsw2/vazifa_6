const Joi = require("joi");

const bookValidator = (data) => {
  const schema = Joi.object({
    title: Joi.string().min(3).max(200).required(),

    pages: Joi.number().integer().min(1).required(),

    publishedYear: Joi.number().integer().min(1000).max(new Date().getFullYear()).required(),

    genre: Joi.string().valid(`Comedy", "Harror`).required(),

    description: Joi.string().min(10).allow("").optional(),

    period: Joi.string().valid(`Temuriylar davri`, `Jadid davri`, `Mustaqillik davri`).required(),

    imageUrl: Joi.string().uri().required(),

    author: Joi.string().required()
  });

  return schema.validate(data);
};

module.exports = bookValidator;