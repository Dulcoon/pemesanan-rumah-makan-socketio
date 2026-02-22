import React, { useState } from "react";
import { useCart } from "../../context/CartContext";
import api from "../../services/api";
import { Link, useNavigate } from "react-router";

const Cart = () => {
    const { items, updateQty, removeItem, totalPrice, tableId, clearCart } =
        useCart();
    const [customerName, setCustomerName] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handlePayment = async () => {
        if (!customerName) return alert("Nama pelanggan wajib diisi!");
        if (!tableId) return alert("Pindai QR Code meja terlebih dahulu!");

        setLoading(true);
        try {
            const { data } = await api.post("/payments", {
                items,
                tableId,
                customerName,
            });

            window.snap.pay(data.snapToken, {
                onSuccess: function (result: any) {
                    console.log("Payment success", result);
                    const orderId = result.order_id;
                    localStorage.setItem("orderId", orderId);
                    clearCart();
                    alert("Pembayaran Berhasil!");
                    navigate("/status");
                },
                onPending: function (result: any) {
                    console.log("Payment pending", result);
                    alert("Menunggu Pembayaran...");
                },
                onError: function (result: any) {
                    console.log("Payment error", result);
                    alert("Pembayaran Gagal!");
                },
                onClose: function () {
                    console.log("Customer closed the popup without finishing the payment");
                    alert("Pembayaran Dibatalkan");
                },
            });
        } catch (error) {
            console.error("Payment Error:", error);
            alert("Gagal memproses pembayaran");
        } finally {
            setLoading(false);
        }
    };

    if (items.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-screen p-4 dark:bg-boxdark">
                <h2 className="text-xl font-bold mb-4 dark:text-white">Keranjang Kosong</h2>
                <p className="text-gray-500 mb-6 dark:text-white">Belum ada menu yang dipilih.</p>
                <Link
                    to={`/menu/default/${tableId || ""}`}
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                    Kembali ke Menu
                </Link>
            </div>
        );
    }

    return (
        <div className="p-4 max-w-md mx-auto pb-24 dark:bg-gray-900 ">
            <h2 className="text-2xl font-bold mb-4 dark:text-white ">🛒 Keranjang</h2>

            <div className="mb-4 p-4 bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700">
                <label className="block text-sm font-medium mb-1 dark:text-white">
                    Nama Pemesan <span className="text-red-500">*</span>
                </label>
                <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Masukkan nama Anda"
                    className="w-full p-2 border rounded border-gray-200 dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:border-blue-500 focus:outline-none"
                />
            </div>

            <div className="space-y-4">
                {items.map((item) => (
                    <div
                        key={item._id}
                        className="flex justify-between items-center bg-white dark:bg-gray-800 p-4 rounded-lg shadow border border-gray-200 dark:border-gray-700"
                    >
                        <div className="flex-1">
                            <h4 className="font-semibold dark:text-white">{item.name}</h4>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                Rp {item.price.toLocaleString()} x {item.qty}
                            </p>
                            <p className="font-bold text-blue-600 dark:text-blue-400">
                                Rp {(item.price * item.qty).toLocaleString()}
                            </p>
                        </div>

                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => updateQty(item._id, item.qty - 1)}
                                className="w-8 h-8 flex items-center justify-center bg-gray-100 dark:bg-gray-700 rounded hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-600 dark:text-white"
                            >
                                -
                            </button>
                            <span className="w-4 text-center dark:text-white">{item.qty}</span>
                            <button
                                onClick={() => updateQty(item._id, item.qty + 1)}
                                className="w-8 h-8 flex items-center justify-center bg-gray-100 dark:bg-gray-700 rounded hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-600 dark:text-white"
                            >
                                +
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Footer Summary */}
            <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 p-4 border-t border-gray-200 dark:border-gray-700 shadow-lg">
                <div className="max-w-md mx-auto">
                    <div className="flex justify-between items-center mb-4">
                        <span className="text-lg font-bold dark:text-white">Total:</span>
                        <span className="text-xl font-bold text-blue-600 dark:text-white">
                            Rp {totalPrice.toLocaleString()}
                        </span>
                    </div>

                    <button
                        onClick={handlePayment}
                        disabled={loading}
                        className={`w-full py-3 rounded-lg text-white font-bold text-lg transition ${loading
                            ? "bg-gray-400 cursor-not-allowed"
                            : "bg-blue-600 hover:bg-blue-700"
                            }`}
                    >
                        {loading ? "Memproses..." : "Bayar Sekarang"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Cart;