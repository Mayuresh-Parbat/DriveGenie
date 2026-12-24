const nodemailer = require("nodemailer");

const sendOtpEmail = async ({ recipientEmail, recipientName, otp }) => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_APP_PASSWORD) {
    throw new Error(
      "Email service is not configured. Add EMAIL_USER and EMAIL_APP_PASSWORD to backend/.env."
    );
  }
