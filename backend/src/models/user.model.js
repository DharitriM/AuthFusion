const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  email: String,
  phone: String,

  passwordHash: String,
  pinHash: String,

  securityQuestion: {
    question: String,
    answerHash: String,
  },

  otp: {
    code: String,
    expiresAt: Date,
  },

  qrSessionToken: String,

  authMethods: {
    password: Boolean,
    pin: Boolean,
    otp: Boolean,
    securityQuestion: Boolean,
    qr: Boolean,
    face: Boolean,
    fingerprint: Boolean,
  },
});

module.exports = mongoose.model("User", UserSchema);
