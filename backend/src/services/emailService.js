const nodemailer = require("nodemailer");

const sendOtpEmail = async ({ recipientEmail, recipientName, otp }) => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_APP_PASSWORD) {
    throw new Error(
      "Email service is not configured. Add EMAIL_USER and EMAIL_APP_PASSWORD to backend/.env."
    );
  }
  
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_APP_PASSWORD,
    },
  });
  
  await transporter.sendMail({
    from: process.env.MAIL_FROM || process.env.EMAIL_USER,
    to: recipientEmail,
    subject: "Verify your DriveGenie account",
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 32px; background: #0d1727; color: #f7f9ff; border-radius: 16px;">
        <p style="color: #93efd8; font-size: 13px; font-weight: 700; letter-spacing: 2px;">
          DRIVEGENIE ACCOUNT VERIFICATION
        </p>

        <h1 style="font-size: 28px; margin: 16px 0;">
          Welcome, ${recipientName}.
        </h1>

        <p style="color: #c2cee0; line-height: 1.6;">
          Use the verification code below to activate your DriveGenie account.
          This code expires in 10 minutes.
        </p>

