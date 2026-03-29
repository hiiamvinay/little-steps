const exporess = require("express");

const authController = require("../controllers/authController");

const router = exporess.Router();

router.post("/signup", authController.signup);
router.post("/login", authController.login);
router.post("/profile", authController.logout);
router.post("/otp", authController.otp);
router.delete("/delete", authController.delete);
router.put("/forgot-password", authController.forgotPassword);
router.put("/forgot-password/verify", authController.verifyForgotPasswordOtp);

module.exports = router;
