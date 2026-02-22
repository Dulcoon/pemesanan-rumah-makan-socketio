import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import api from "../../services/api";
import { Link, useNavigate } from "react-router";

const socket = io("http://localhost:5000");

// Define Order interface
interface Order {
    _id: string;
    tableId: string;
    status: string;
    items: any[];
    totalPrice: number;
    orderId: string;
}

const OrderStatus = () => {
    const [order, setOrder] = useState<Order | null>(null);
    const [loading, setLoading] = useState(true);
    const [errorMsg, setErrorMsg] = useState("");
    const orderId = localStorage.getItem("orderId");
    const navigate = useNavigate();

    useEffect(() => {
        if (!orderId) {
            setLoading(false);
            return;
        }

        // Fetch initial data
        const fetchOrder = async () => {
            try {
                const res = await api.get(`/orders/by-order-id/${orderId}`);
                setOrder(res.data);
                setErrorMsg("");
            } catch (err: any) {
                console.error("Failed to fetch order", err);
                if (err.response && err.response.status === 404) {
                    // It's possible the webhook hasn't processed it yet
                    setErrorMsg("Menunggu konfirmasi pembayaran...");
                } else {
                    setErrorMsg("Terjadi kesalahan saat mengambil data pesanan.");
                }
            } finally {
                setLoading(false);
            }
        };

        // Poll immediately, then set interval if not found
        fetchOrder();

        const interval = setInterval(() => {
            if (!order) fetchOrder();
        }, 5000); // Check every 5 seconds until it appears

        return () => clearInterval(interval);
    }, [orderId, order]);

    useEffect(() => {
        socket.on("order:update", (updatedOrder: Order) => {
            if (updatedOrder._id === orderId || updatedOrder.orderId === orderId) {
                setOrder(updatedOrder);
            }
        });

        return () => {
            socket.off("order:update");
        };
    }, [orderId]);

    // Handle No Layout Found
    if (!orderId && !loading && !order) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-[#f8f7f6] dark:bg-[#221810]">
                <h2 className="text-xl font-bold mb-4 text-[#221810] dark:text-white">Pesanan Tidak Ditemukan</h2>
                <p className="text-[#9a6c4c] mb-6 dark:text-gray-300">Anda belum melakukan pesanan apa pun.</p>
                <Link
                    to={`/`}
                    className="px-6 py-3 bg-[#ee7c2b] text-white rounded-xl hover:bg-[#d9651a] font-semibold transition-all shadow-lg shadow-[#ee7c2b]/30"
                >
                    Kembali ke Beranda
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
                <header className="sticky top-0 z-50 bg-white/95 dark:bg-[#2d2118]/95 backdrop-blur-sm border-b border-[#ee7c2b]/20 px-4 py-4 shadow-sm">
                    <div className="max-w-7xl mx-auto w-full flex items-center justify-between text-[#221810] dark:text-white">
                        <div className="flex items-center gap-4">
                            <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors">
                                <span className="material-symbols-outlined text-[24px]">arrow_back</span>
                            </button>
                            <h1 className="text-xl font-bold tracking-tight">Status Pesanan</h1>
                        </div>
                    </div>
                </header>

                <main className="flex-1 w-full max-w-lg mx-auto px-4 py-8">
                    {loading && !order ? (
                        <div className="bg-white dark:bg-[#2d2118] p-6 rounded-2xl shadow-sm border border-stone-200 dark:border-stone-800 animate-pulse flex flex-col items-center justify-center">
                            <div className="w-16 h-16 rounded-full bg-stone-200 dark:bg-stone-700 mb-4"></div>
                            <div className="h-4 w-3/4 bg-stone-200 dark:bg-stone-700 rounded mb-2"></div>
                            <div className="h-3 w-1/2 bg-stone-200 dark:bg-stone-700 rounded"></div>
                        </div>
                    ) : order ? (
                        <div className="bg-white dark:bg-[#2d2118] rounded-2xl shadow-sm border border-stone-200 dark:border-stone-800 overflow-hidden">
                            {/* Status Header */}
                            <div className={`p-6 text-center ${order.status === 'DONE' ? 'bg-green-50 dark:bg-green-900/20' : 'bg-orange-50 dark:bg-orange-900/20'}`}>
                                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white dark:bg-stone-800 shadow-sm mb-4">
                                    <span className={`material-symbols-outlined text-4xl ${order.status === 'DONE' ? 'text-green-500' : 'text-[#ee7c2b]'}`}>
                                        {order.status === "DONE" ? "check_circle" : order.status === "COOKING" ? "restaurant" : "receipt_long"}
                                    </span>
                                </div>
                                <h2 className="text-2xl font-bold text-[#221810] dark:text-white mb-2">
                                    {order.status === "PAID" ? "Pesanan Diterima" :
                                        order.status === "COOKING" ? "Sedang Disiapkan" :
                                            "Pesanan Selesai"}
                                </h2>
                                <p className="text-sm text-[#9a6c4c] dark:text-gray-400">
                                    {order.status === "PAID" ? "Dapur sedang meninjau pesanan Anda" :
                                        order.status === "COOKING" ? "Koki kami sedang memasak pesanan Anda secara spesial" :
                                            "Silakan ambil pesanan Anda atau tunggu pramusaji kami"}
                                </p>
                            </div>

                            {/* Details */}
                            <div className="p-6">
                                <div className="flex justify-between items-center bg-stone-50 dark:bg-stone-800 rounded-xl p-4 mb-6">
                                    <div className="flex flex-col">
                                        <span className="text-xs text-[#9a6c4c] dark:text-gray-400 mb-1">Nomor Meja</span>
                                        <span className="font-bold text-lg dark:text-white">{order.tableId}</span>
                                    </div>
                                    <div className="flex flex-col text-right">
                                        <span className="text-xs text-[#9a6c4c] dark:text-gray-400 mb-1">Order ID</span>
                                        <span className="font-mono text-sm font-bold dark:text-gray-300">{order.orderId.substring(0, 12)}...</span>
                                    </div>
                                </div>

                                <h3 className="font-bold text-[#221810] dark:text-white mb-4">Ringkasan Item</h3>
                                <div className="space-y-4 mb-6">
                                    {order.items.map((item: any, idx: number) => (
                                        <div key={idx} className="flex justify-between items-start">
                                            <div className="flex gap-3">
                                                <div className="w-8 h-8 rounded-lg bg-stone-100 dark:bg-stone-700 flex items-center justify-center font-bold text-sm text-[#ee7c2b]">
                                                    {item.qty}x
                                                </div>
                                                <div>
                                                    <p className="font-semibold text-sm dark:text-white">{item.name}</p>
                                                    <p className="text-xs text-[#9a6c4c] dark:text-gray-400">Rp {item.price.toLocaleString()}</p>
                                                </div>
                                            </div>
                                            <span className="font-bold text-sm dark:text-white">
                                                Rp {(item.qty * item.price).toLocaleString()}
                                            </span>
                                        </div>
                                    ))}
                                </div>

                                <div className="border-t border-dashed border-stone-200 dark:border-stone-700 pt-4 flex justify-between items-center">
                                    <span className="font-bold text-[#221810] dark:text-white">Total</span>
                                    <span className="font-bold text-[#ee7c2b] text-xl">Rp {order.totalPrice.toLocaleString()}</span>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="bg-white dark:bg-[#2d2118] p-8 rounded-2xl shadow-sm border border-stone-200 dark:border-stone-800 text-center flex flex-col items-center justify-center">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#ee7c2b] mb-4"></div>
                            <h3 className="font-bold text-lg mb-2 dark:text-white">Memproses...</h3>
                            <p className="text-sm text-[#9a6c4c] dark:text-gray-400">{errorMsg || "Menyesuaikan sinkronisasi dengan server"}</p>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

export default OrderStatus;
