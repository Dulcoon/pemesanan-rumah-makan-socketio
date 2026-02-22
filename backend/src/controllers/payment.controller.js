const snap = require("../config/midtrans");

exports.createPayment = async (req, res) => {
    const { items, tableId, customerName } = req.body;

    // HITUNG ULANG DI BACKEND (ANTI MANIPULASI)
    const grossAmount = items.reduce(
        (sum, item) => sum + item.price * item.qty,
        0
    );

    const orderId = `ORDER-${Date.now()}`;

    const parameter = {
        transaction_details: {
            order_id: orderId,
            gross_amount: grossAmount,
        },
        item_details: items.map((item) => ({
            id: item._id,
            price: item.price,
            quantity: item.qty,
            name: item.name,
        })),
        custom_field1: tableId,
        custom_field2: customerName,
    };

    try {
        const transaction = await snap.createTransaction(parameter);
        res.json({
            snapToken: transaction.token,
            orderId,
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
