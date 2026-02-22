const crypto = require("crypto");
const Order = require("../models/Order");
const { emitNewOrder } = require("../socket");


exports.handleCallback = async (req, res) => {
    try {
        const {
            order_id,
            status_code,
            gross_amount,
            signature_key,
            transaction_status,
            payment_type,
            transaction_id,
            custom_field1, // tableId
            custom_field2, // customerName
            item_details,
        } = req.body;

        // console.log("🔔 Midtrans Callback Received");
        // console.log("OrderID:", order_id);
        // console.log("CustomerName (custom_field2):", custom_field2);


        // 1️⃣ VALIDASI SIGNATURE (WAJIB)
        const serverKey = process.env.MIDTRANS_SERVER_KEY;
        const payload = order_id + status_code + gross_amount + serverKey;

        const expectedSignature = crypto
            .createHash("sha512")
            .update(payload)
            .digest("hex");

        if (signature_key !== expectedSignature) {
            return res.status(403).json({ message: "Invalid signature" });
        }

        // 2️⃣ CEK STATUS SUKSES
        if (transaction_status !== "settlement") {
            return res.status(200).json({ message: "Payment not settled" });
        }

        // 3️⃣ CEK DUPLIKASI CALLBACK
        const existing = await Order.findOne({ orderId: order_id });
        if (existing) {
            return res.status(200).json({ message: "Order already exists" });
        }

        // 4️⃣ CREATE ORDER (FINAL)
        const items = (item_details || []).map((item) => ({
            name: item.name,
            price: item.price,
            qty: item.quantity,
        }));

        const order = await Order.create({
            orderId: order_id,
            tableId: custom_field1,
            customerName: custom_field2,
            items,
            totalPrice: Number(gross_amount),
            payment: {
                method: payment_type,
                transactionStatus: transaction_status,
                transactionId: transaction_id,
            },
        });

        if (!order) {
            console.error("❌ Order not created");
        }

        // 5️⃣ EMIT SOCKET.IO
        emitNewOrder(order);

        return res.status(200).json({ message: "Order created", order });
    } catch (err) {
        console.error("Midtrans callback error:", err);
        return res.status(500).json({ message: "Server error" });
    }
};
