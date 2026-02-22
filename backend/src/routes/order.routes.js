const express = require("express");
const router = express.Router();
const { updateStatus, getByOrderId, getActiveOrders, getHistoryOrders } = require("../controllers/order.controller");
const { verifyToken, requireRoles } = require("../midlewares/auth.middleware");

// protected routes
router.patch("/:id/status", verifyToken, requireRoles("ADMIN", "CASHIER"), updateStatus);
router.get("/active", verifyToken, requireRoles("ADMIN", "CASHIER"), getActiveOrders);
router.get("/history", verifyToken, requireRoles("ADMIN", "CASHIER"), getHistoryOrders);

// public routes
router.get("/by-order-id/:orderId", getByOrderId);

module.exports = router;