const Order = require("../models/Order");
const { emitOrderUpdate } = require("../socket");

exports.updateStatus = async (req, res) => {
    try {
        const { status } = req.body;

        const order = await Order.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        );

        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }

        emitOrderUpdate(order);

        res.json(order);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getByOrderId = async (req, res) => {
    try {
        const order = await Order.findOne({ orderId: req.params.orderId });
        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }
        res.json(order);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getActiveOrders = async (req, res) => {
    try {
        const orders = await Order.find({ status: { $ne: "DONE" }, }).sort({ createdAt: -1 });
        res.json(orders);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getHistoryOrders = async (req, res) => {
    try {
        const orders = await Order.find({ status: "DONE" }).sort({ createdAt: -1 });
        res.json(orders);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};