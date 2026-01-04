const express = require("express");
const router = express.Router();

const {
  register,
  login,
  getMe,
} = require("../controllers/authenticationController.js");
const { validate } = require("../middleware/validation.middleware.js");
const {
  validateRegister,
  validateLogIn,
} = require("../validators/auth.validator.js");
const {
  authMiddleware,
} = require("../middleware/authentication.middleware.js");

router.post("/register", validate(validateRegister), register);
router.post("/login", validate(validateLogIn), login);
router.get("/me", authMiddleware, getMe);
module.exports = router;
