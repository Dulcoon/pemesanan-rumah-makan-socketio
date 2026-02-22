const express = require("express");
const router = express.Router();
const authController = require("../controllers/auth.controller");
const { verifyToken, requireRoles } = require("../midlewares/auth.middleware");

router.post("/register", verifyToken, requireRoles("ADMIN"), authController.register);
router.post("/login", authController.login);
router.post("/logout", verifyToken, requireRoles("ADMIN", "CASHIER"), authController.logout);
router.get("/users", verifyToken, requireRoles("ADMIN"), authController.getUsers);
router.get("/me", verifyToken, authController.getMe);

module.exports = router;
