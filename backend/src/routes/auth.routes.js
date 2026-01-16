const router = require("express").Router();
const controller = require("../controllers/auth.controller");

router.post("/register", controller.register);
router.post("/login/password", controller.loginWithPassword);
router.post("/login/pin", controller.loginWithPin);
router.post("/login/otp/send", controller.sendOTP);
router.post("/login/otp/verify", controller.verifyOTP);
router.get("/login/qr", controller.generateQR);

module.exports = router;
