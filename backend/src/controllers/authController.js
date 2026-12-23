const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const jwt = require("jsonwebtoken");

const User = require("../models/User");
const { sendOtpEmail } = require("../services/emailService");

const createToken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });
};

const getSafeUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  isEmailVerified: user.isEmailVerified,
  createdAt: user.createdAt,
});

const createOtp = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

const hashOtp = (otp) => {
  return crypto.createHash("sha256").update(otp).digest("hex");
};

const isConfiguredAdminEmail = (email) => {
  return (
    process.env.ADMIN_EMAIL &&
    email.toLowerCase() === process.env.ADMIN_EMAIL.toLowerCase()
  );
};

const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Name, email, and password are required.",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must contain at least 6 characters.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    let user = await User.findOne({ email: normalizedEmail }).select(
      "+password +emailOtpHash +emailOtpExpires"
    );

    if (user?.isEmailVerified) {
      return res.status(409).json({
        message: "An account already exists with this email. Please sign in.",
      });
    }
    
    const hashedPassword = await bcrypt.hash(password, 12);
    const otp = createOtp();

    if (user) {
      user.name = name.trim();
      user.password = hashedPassword;
      user.role = isConfiguredAdminEmail(normalizedEmail) ? "admin" : "user";
      user.emailOtpHash = hashOtp(otp);
      user.emailOtpExpires = new Date(Date.now() + 10 * 60 * 1000);

      await user.save();
    } else {
      user = await User.create({
        name: name.trim(),
        email: normalizedEmail,
        password: hashedPassword,
        role: isConfiguredAdminEmail(normalizedEmail) ? "admin" : "user",
        emailOtpHash: hashOtp(otp),
        emailOtpExpires: new Date(Date.now() + 10 * 60 * 1000),
      });
    }

    await sendOtpEmail({
      recipientEmail: user.email,
      recipientName: user.name,
      otp,
    });

    return res.status(201).json({
      message: "Verification code sent to your email address.",
      email: user.email,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message || "Unable to create your account.",
    });
  }
};

const verifyEmailOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({
        message: "Email and verification code are required.",
      });
    }

    const user = await User.findOne({
      email: email.trim().toLowerCase(),
    }).select("+emailOtpHash +emailOtpExpires");

    if (!user) {
      return res.status(404).json({
        message: "No account was found with this email.",
      });
    }

    const isOtpValid =
      user.emailOtpHash === hashOtp(otp) &&
      user.emailOtpExpires &&
      user.emailOtpExpires.getTime() > Date.now();

    if (!isOtpValid) {
      return res.status(400).json({
        message: "Verification code is invalid or has expired.",
      });
    }

    user.isEmailVerified = true;
    user.emailOtpHash = undefined;
    user.emailOtpExpires = undefined;

    await user.save();
    
    return res.status(200).json({
      message: "Email verified successfully.",
      token: createToken(user._id),
      user: getSafeUser(user),
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message || "Unable to verify email.",
    });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required.",
      });
    }

    const user = await User.findOne({
      email: email.trim().toLowerCase(),
    }).select("+password");

    if (!user) {
      return res.status(401).json({
        message: "Incorrect email or password.",
      });
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.password);

    if (!isPasswordCorrect) {
      return res.status(401).json({
        message: "Incorrect email or password.",
      });
    }

    if (!user.isEmailVerified) {
      return res.status(403).json({
        message: "Verify your email before signing in.",
        needsVerification: true,
        email: user.email,
      });
    }
    
    return res.status(200).json({
      message: "Signed in successfully.",
      token: createToken(user._id),
      user: getSafeUser(user),
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message || "Unable to sign in.",
    });
  }
};

const getCurrentUser = async (req, res) => {
  return res.status(200).json({
    user: getSafeUser(req.user),
  });
};

module.exports = {
  registerUser,
  verifyEmailOtp,
  loginUser,
  getCurrentUser,
};

