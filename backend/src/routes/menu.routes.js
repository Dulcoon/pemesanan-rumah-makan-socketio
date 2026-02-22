const express = require("express");
const router = express.Router();
const menuController = require("../controllers/menu.controller");
const { verifyToken, requireRoles } = require("../midlewares/auth.middleware");
const upload = require("../config/upload");

// protected routes (with image upload support)
router.post("/", verifyToken, requireRoles("ADMIN"), upload.single("image"), menuController.createMenu);
router.put("/:id", verifyToken, requireRoles("ADMIN"), upload.single("image"), menuController.updateMenu);
router.delete("/:id", verifyToken, requireRoles("ADMIN"), menuController.deleteMenu);

// public routes
router.get("/", menuController.getMenus);
router.get("/:id", menuController.getMenuById);

module.exports = router;
