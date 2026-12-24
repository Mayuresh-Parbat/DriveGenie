const express = require("express");

const {
  registerUser,
  verifyEmailOtp,
  loginUser,
  getCurrentUser,
} = require("../controllers/authController");

const { protect } = require("../middleware/authMiddleware");
