const User = require("../models/user.js");
const generateToken = require("../utils/tokenGenerator.js");
const bcrypt = require("bcrypt");

//POST /api/auth/register – public
const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    //check if user exist
    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res
        .status(409)
        .json({ message: req.__("auth.registrationFailed") });
    //create a new user

    const newUser = await User.create({ name, email, password, role });
    //generate JWT token

    res.status(201).json({ message: req.__("auth.registrationSuccess") });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: req.__("auth.registrationFailed") });
  }
};

//POST /api/auth/login – returns { token }

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    //check if user is regiestered
    const existingUser = await User.findOne({ email });
    if (!existingUser)
      return res.status(400).json({ message: "Invalid email or Password" });

    //validate password
    const isMatch = await bcrypt.compare(password, existingUser.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }
    const token = generateToken(existingUser);
    res.status(201).json({ token });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Login failed" });
  }
};

//GET /api/auth/me – authenticated

// Controller to get the authenticated user's info
const getMe = async (req, res) => {
  try {
    // req.user was set by authMiddleware after verifying token
    const userId = req.user.id;

    // Fetch the user from the database (exclude sensitive info like password)
    const user = await User.findById(userId).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ user });
  } catch (error) {
    console.error("Error fetching user:", error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { register, login, getMe };
