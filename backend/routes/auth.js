const express = require("express");
const router = express.Router();
const authController = require("../controllers/auth.js");
const { isLoggedIn } = require("../middleware/auth");
const wrapAsync = require("../utils/wrapAsync.js");

//GET & UPDATE LOGGED-IN USER
router.get("/auth/me", isLoggedIn, wrapAsync(authController.getMe));

router.put("/auth/me", isLoggedIn, wrapAsync(authController.updateMe));

router.post("/register", wrapAsync(authController.register));

router.post("/login", wrapAsync(authController.login));

router.post("/logout", isLoggedIn, wrapAsync(authController.logout));

module.exports = router;
