import React, { useState } from "react";
import { useCart } from "../../context/CartContext";
import api from "../../services/api";
import { Link, useNavigate } from "react-router";

const Cart = () => {
    const { items, updateQty, removeItem, totalPrice, tableId, clearCart } = useCart();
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

            if (window.snap) {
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
            } else {
                alert("Payment gateway is not loaded");
            }
        } catch (error) {
            console.error("Payment Error:", error);
            alert("Gagal memproses pembayaran");
        } finally {
            setLoading(false);
        }
    };

    if (items.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-[#f8f7f6] dark:bg-[#221810]">
                <h2 className="text-xl font-bold mb-4 text-[#221810] dark:text-white">Keranjang Kosong</h2>
                <p className="text-[#9a6c4c] mb-6 dark:text-gray-300">Belum ada menu yang dipilih.</p>
                <Link
                    to={`/menu/default/${tableId || ""}`}
                    className="px-6 py-3 bg-[#ee7c2b] text-white rounded-xl hover:bg-[#d9651a] font-semibold transition-all shadow-lg shadow-[#ee7c2b]/30"
                >
                    Kembali ke Menu
                </Link>
            </div>
        );
    }

    return (
        <div className="bg-[#f8f7f6] dark:bg-[#221810] font-display text-[#221810] dark:text-white antialiased min-h-screen pb-20">
            {/* Desktop Background Wrapper */}
            <div className="fixed inset-0 w-full h-full z-0 flex items-center justify-center pointer-events-none opacity-10 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ee7c2b\' fill-opacity=\'0.05\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]">
                {/* Decorative Background Pattern */}
            </div>

            {/* Main App Container */}
            <div className="relative w-full min-h-screen flex flex-col z-10">
                {/* Header */}
                <header className="sticky top-0 z-50 bg-white/95 dark:bg-[#2d2118]/95 backdrop-blur-sm border-b border-[#ee7c2b]/20 px-4 py-4 flex items-center justify-between shadow-sm">
                    <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <Link to={`/menu/default/${tableId || ""}`} className="p-2 -ml-2 rounded-full hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors text-[#221810] dark:text-white">
                                <span className="material-symbols-outlined text-[24px]">arrow_back</span>
                            </Link>
                            <h1 className="text-xl font-bold tracking-tight">Keranjang Belanja</h1>
                        </div>
                        <button className="p-2 -mr-2 rounded-full hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors text-[#221810] dark:text-white relative">
                            <span className="material-symbols-outlined text-[24px]">more_vert</span>
                        </button>
                    </div>
                </header>

                {/* Content Area */}
                <main className="flex-1 max-w-7xl mx-auto px-4 py-8 lg:flex lg:gap-8 w-full">
                    {/* Left Column: Items */}
                    <div className="lg:flex-1">
                        <h2 className="text-lg font-bold mb-6 hidden lg:block">Item dalam Keranjang</h2>
                        <div className="flex flex-col gap-4">
                            {items.map((item) => (
                                <div key={item._id} className="bg-white dark:bg-[#2d2118] p-4 lg:p-6 rounded-xl shadow-sm border border-stone-100 dark:border-stone-800 flex flex-col gap-3 group">
                                    <div className="flex gap-4">
                                        <div className="shrink-0">
                                            <div
                                                className="w-[100px] h-[100px] rounded-lg bg-stone-200 dark:bg-stone-700 bg-cover bg-center shadow-inner"
                                                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200&h=200&fit=crop')` }}
                                            ></div>
                                        </div>
                                        <div className="flex-1 flex flex-col justify-between min-w-0">
                                            <div>
                                                <h3 className="font-bold text-lg leading-tight mb-1 truncate">{item.name}</h3>
                                                <p className="text-sm text-[#9a6c4c] dark:text-gray-400 mb-1 truncate">
                                                    Rp {item.price.toLocaleString()}
                                                </p>
                                            </div>
                                            <div className="flex items-end justify-between">
                                                <span className="font-semibold text-[#ee7c2b] text-base">
                                                    Rp {(item.price * item.qty).toLocaleString()}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between border-t border-dashed border-stone-200 dark:border-stone-700 pt-3 mt-1">
                                        <button className="text-sm font-medium text-[#9a6c4c] dark:text-gray-400 hover:text-[#ee7c2b] dark:hover:text-[#ee7c2b] flex items-center gap-1">
                                            <span className="material-symbols-outlined text-[18px]">edit_note</span>Catatan
                                        </button>
                                        <div className="flex items-center gap-4 bg-stone-50 dark:bg-stone-800/50 rounded-lg p-1.5">
                                            <button
                                                onClick={() => removeItem(item._id)} // Quick remove completely if desired, or decrement
                                                className="hidden"
                                            />
                                            <button
                                                onClick={() => updateQty(item._id, item.qty - 1)}
                                                className="w-8 h-8 flex items-center justify-center rounded-md bg-white dark:bg-stone-700 shadow-sm text-[#221810] dark:text-white hover:bg-stone-100 dark:hover:bg-stone-600 transition-all"
                                            >
                                                <span className="material-symbols-outlined text-[18px]">remove</span>
                                            </button>
                                            <span className="w-6 text-center text-base font-semibold focus:ring-0">
                                                {item.qty}
                                            </span>
                                            <button
                                                onClick={() => updateQty(item._id, item.qty + 1)}
                                                className="w-8 h-8 flex items-center justify-center rounded-md bg-[#ee7c2b] text-white shadow-sm hover:bg-[#d9651a] transition-all"
                                            >
                                                <span className="material-symbols-outlined text-[18px]">add</span>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Column: Summary */}
                    <div className="lg:w-96 mt-8 lg:mt-0">
                        <div className="sticky top-24 bg-white dark:bg-[#2d2118] rounded-2xl shadow-sm border border-stone-200 dark:border-stone-800 p-6">
                            <h2 className="text-lg font-bold mb-6">Ringkasan Pembayaran</h2>

                            {/* Input Nama Pemesan */}
                            <div className="mb-6">
                                <label className="block text-sm font-bold text-[#221810] dark:text-gray-300 mb-2">
                                    Nama Pemesan <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    value={customerName}
                                    onChange={(e) => setCustomerName(e.target.value)}
                                    placeholder="Masukkan nama Anda"
                                    className="w-full p-3 border border-stone-200 dark:border-stone-700 rounded-lg dark:bg-stone-800 dark:text-white focus:border-[#ee7c2b] focus:ring-1 focus:ring-[#ee7c2b] outline-none transition-all placeholder:text-sm"
                                    required
                                />
                            </div>

                            <div className="flex flex-col gap-4 text-sm">
                                <div className="flex justify-between items-center text-[#9a6c4c] dark:text-gray-400">
                                    <span>Total Harga ({items.length} Item)</span>
                                    <span className="font-medium text-[#221810] dark:text-white">Rp {totalPrice.toLocaleString()}</span>
                                </div>
                                <div className="h-px bg-stone-200 dark:bg-stone-700 my-1"></div>
                                <div className="flex justify-between items-center">
                                    <span className="font-bold text-base text-[#221810] dark:text-white">Total Pembayaran</span>
                                    <span className="font-bold text-xl text-[#ee7c2b]">Rp {totalPrice.toLocaleString()}</span>
                                </div>
                            </div>

                            <div className="mt-8">
                                <button
                                    onClick={handlePayment}
                                    disabled={loading || items.length === 0}
                                    className={`w-full text-white font-bold py-4 px-6 rounded-xl shadow-lg transition-all flex items-center justify-center gap-3 group ${loading ? 'bg-gray-400 cursor-not-allowed shadow-none' : 'bg-[#ee7c2b] hover:bg-[#d9651a] shadow-[#ee7c2b]/30 active:scale-[0.98]'
                                        }`}
                                >
                                    <span className="text-base">{loading ? "Memproses..." : "Bayar Sekarang"}</span>
                                    {!loading && <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>}
                                </button>
                            </div>
                            <p className="mt-6 text-xs text-center text-stone-400 dark:text-stone-500">
                                Pesanan akan diproses segera setelah pembayaran dikonfirmasi.
                            </p>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Cart;