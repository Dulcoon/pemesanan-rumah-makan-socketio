const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema(
    {
        orderId: {
            type: String,
            required: true,
            unique: true,
        },
        tableId: {
            type: String,
            required: true,
        },
        customerName: {
            type: String,
            required: true,
        },
        items: [
            {
                menuId: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "Menu",
                },
                name: String,
                price: Number, // snapshot
                qty: Number,
            },
        ],
        totalPrice: {
            type: Number,
            required: true,
        },
        status: {
            type: String,
            enum: ["PAID", "COOKING", "DONE"],
            default: "PAID",
        },
        payment: {
            method: String, // QRIS, GOPAY, etc
            transactionStatus: String,
            transactionId: String,
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Order", OrderSchema);
