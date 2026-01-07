const User = require("../models/user.js");
const generateToken = require("../utilities/tokenGenerator.js");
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
        .json({ message: req.__("auth.UserAlreadyExists") });
    //create a new user
    const newUser = await User.create({ name, email, password, role });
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
const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ user });
  } catch (error) {
    console.error("Error fetching user:", error);
    res.status(500).json({ message: "Server error" });
  }
};
//PATCH /api/users/:id – self or admin
const updateUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    if (name) user.name = name;
    if (email) user.email = email;
    if (password) user.password = password;
    await user.save();

    const result = user.toObject();
    delete result.password;

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//PATCH /api/users/:id/role – admin only
const updateRole=async (req, res)=>{


  
}
module.exports = { register, login, getMe, updateUser };
