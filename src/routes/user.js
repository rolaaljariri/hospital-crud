const express = require("express");
const router = express.Router();

const {
  register,
  login,
  getMe,
  updateUser,
} = require("../controllers/authenticationController.js");
const { validate } = require("../middleware/validation.middleware.js");
const {
  validateRegister,
  validateLogIn,
} = require("../validators/auth.validator.js");
const {
  authenticateMiddleware,
} = require("../middleware/authentication.middleware.js");
const authorize = require("../middleware/authorization.middleware.js");

router.post("/register", validate(validateRegister), register);
router.post("/login", validate(validateLogIn), login);
router.get("/me", authenticateMiddleware, authorize("adminSelf"), getMe);
router.patch("/user", authenticateMiddleware, updateUser);
module.exports = router;
