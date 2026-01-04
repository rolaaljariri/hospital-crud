const joi = require("joi");

const createmedicalReport = joi.object({
  patient: joi.string().required(),
  doctor: joi.string().required(),
  diagnosis: joi.string().required(),
  prescriptions: joi.string().required(),
});

module.exports = { createmedicalReport };
