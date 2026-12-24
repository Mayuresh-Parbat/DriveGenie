const express = require("express");

const {
  registerUser,
  verifyEmailOtp,
  loginUser,
  getCurrentUser,
} = require("../controllers/authController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/register", registerUser);
router.post("/verify-email", verifyEmailOtp);
router.post("/login", loginUser);
router.get("/me", protect, getCurrentUser);

module.exports = router;
