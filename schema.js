const Joi = require("joi");

module.exports.listingSchema = Joi.object({
  listings: Joi.object({
    title: Joi.string().required(),
    description: Joi.string().required(),

    image: Joi.object({
      url: Joi.string().uri().required(),
      // filename: Joi.string().allow("")
    }),

    price: Joi.number().required().min(0),
    location: Joi.string().required(),
    country: Joi.string().required()
  }).required()
});
