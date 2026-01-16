const User = require("../models/user.model");
const { hashValue, compareValue } = require("../utils/hash.util");
const { generateToken } = require("../services/token.service");
const { sendOTP } = require("../services/otp.service");
const { generateQRToken } = require("../services/qr.service");

/* REGISTER */
exports.register = async (req, res) => {
  const { email, password, pin, securityQuestion } = req.body;

  const user = new User({
    email,
    passwordHash: password ? await hashValue(password) : null,
    pinHash: pin ? await hashValue(pin) : null,
    securityQuestion: securityQuestion
      ? {
          question: securityQuestion.question,
          answerHash: await hashValue(securityQuestion.answer),
        }
      : null,
    authMethods: {
      password: !!password,
      pin: !!pin,
      securityQuestion: !!securityQuestion,
    },
  });

  await user.save();
  res.json({ message: "User registered successfully" });
};

/* PASSWORD LOGIN */
exports.loginWithPassword = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user || !user.passwordHash)
    return res.status(400).json({ message: "Invalid credentials" });

  const isValid = await compareValue(password, user.passwordHash);
  if (!isValid)
    return res.status(400).json({ message: "Invalid credentials" });

  res.json({ token: generateToken(user._id) });
};

/* PIN LOGIN */
exports.loginWithPin = async (req, res) => {
  const { email, pin } = req.body;

  const user = await User.findOne({ email });
  if (!user || !user.pinHash)
    return res.status(400).json({ message: "Invalid PIN" });

  const isValid = await compareValue(pin, user.pinHash);
  if (!isValid)
    return res.status(400).json({ message: "Invalid PIN" });

  res.json({ token: generateToken(user._id) });
};

/* SEND OTP */
exports.sendOTP = async (req, res) => {
  const { email } = req.body;
  await sendOTP(email);
  res.json({ message: "OTP sent" });
};

/* VERIFY OTP */
exports.verifyOTP = async (req, res) => {
  const { email, otp } = req.body;

  const user = await User.findOne({ email });
  if (!user || !user.otp)
    return res.status(400).json({ message: "OTP invalid" });

  if (user.otp.expiresAt < new Date())
    return res.status(400).json({ message: "OTP expired" });

  if (user.otp.code !== otp)
    return res.status(400).json({ message: "OTP incorrect" });

  res.json({ token: generateToken(user._id) });
};

/* QR LOGIN */
exports.generateQR = async (req, res) => {
  const qr = await generateQRToken();
  res.json(qr);
};
