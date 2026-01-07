const Joi = require("joi");

//register validation
const validateRegister = Joi.object({
  name: Joi.string()
    .pattern(/^[a-zA-Z]+$/)
    .required(),
  email: Joi.string()
    .email({ tlds: { allow: false } })
    .required(),
  password: Joi.string().min(6).required(),
  confirmPassword: Joi.ref("password"),
  role: Joi.string().valid("doctor", "patient", "admin").required(),
}).with("password", "confirmPassword");
//login validation
const validateLogIn = Joi.object({
  email: Joi.string()
    .email({ tlds: { allow: false } })
    .required(),
  password: Joi.string().required(),
});
module.exports = {
  validateRegister,
  validateLogIn,
};
