const mongoose = require("mongoose");
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const userExisted = await User.findOne({ email });
    if (userExisted) {
      return res.status(400).json({
        status: "failure",
        message: "USER ALREADY EXISTS",
      });
    }
    const newpass = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: newpass });
    return res.status(201).json({
      status: "success",
      message: "USER REGISTERED!",
    });
  } catch (err) {
    return res.status(500).json({ Message: err.message });
  }
};
const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const userExisted = await User.findOne({ email });
    if (!userExisted) {
      return res.status(400).json({
        status: "Failure",
        message: "USER DOES NOT EXIST",
      });
    }
    const pass = await bcrypt.compare(password, userExisted.password);
    if (pass) {
      const token = jwt.sign({ id: userExisted._id },"This is my key");
      res.cookie("token",token);
      return res.status(200).json({
        status: "Success",
        message: "USER LOGGED IN",
        userExisted,
      });
    }
    return res.status(400).json({
      status: "Failure",
      message: "Wrong Credentials",
    });
  } catch (err) {
    return res.status(500).json({
      status: "Failure",
      message: err.message,
    });
  }
};

module.exports = { register, login };
