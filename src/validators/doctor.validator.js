const joi = require("joi");

const createDoctorSchema = 
  joi.object({
    user: joi.string().required(),
    department: joi.string().required(),
    specialization: joi.string().required(),
    yearsOfExperience: joi.number(),
  });

const updateDoctorSchema =
  joi.object({
    department: joi.string().required(),
    specialization: joi.string().required(),
    yearsOfExperience: joi.number(),
  });

module.exports = {
  createDoctorSchema,
  updateDoctorSchema,
};
