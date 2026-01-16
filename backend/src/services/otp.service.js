// otp.service.js
const nodemailer = require("nodemailer");
const User = require("../models/user.model");

exports.sendOTP = async (email) => {
  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  const user = await User.findOne({ email });
  user.otp = {
    code: otp,
    expiresAt: new Date(Date.now() + 5 * 60 * 1000),
  };
  await user.save();

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  await transporter.sendMail({
    to: email,
    subject: "Your OTP",
    text: `Your OTP is ${otp}`,
  });
};
