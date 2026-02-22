const express = require("express");
const cors = require("cors");
const path = require("path");
const menuRoutes = require("./routes/menu.routes");
const paymentRoutes = require("./routes/payment.routes");
const midtransRoutes = require("./routes/midtrans.routes");
const orderRoutes = require("./routes/order.routes");
const authRoutes = require("./routes/auth.routes");
const userRoutes = require("./routes/user.routes");

const app = express();

// middleware global
app.use(cors());
app.use(express.json());

// serve uploaded files (images, etc.)
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

// health check
app.get("/", (req, res) => {
    res.send("API is running 🚀");
});

// routes
app.use("/api/menus", menuRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/midtrans", midtransRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);

module.exports = app;
