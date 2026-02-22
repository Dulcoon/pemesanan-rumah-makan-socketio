const express = require("express");
const router = express.Router();
const userController = require("../controllers/user.controller");
const { verifyToken, requireRoles } = require("../midlewares/auth.middleware");

router.get("/", verifyToken, requireRoles("ADMIN"), userController.getUsers);
router.delete("/:id", verifyToken, requireRoles("ADMIN"), userController.deleteUser);
router.put("/:id", verifyToken, requireRoles("ADMIN"), userController.updateUser);
router.get("/:id", verifyToken, requireRoles("ADMIN"), userController.getUserById);
// router.get("/me", verifyToken, userController.getMe);

module.exports = router;    