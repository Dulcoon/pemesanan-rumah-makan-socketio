import { useEffect, useState } from "react";
import api from "../../services/api";
import { Link } from "react-router";

interface Order {
    _id: string;
    tableId: string;
    status: string;
    customerName: string;
    totalPrice: number;
    // Add other fields as necessary
}

const OrderHistory = () => {
    const [orders, setOrders] = useState<Order[]>([]);

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const res = await api.get("/orders/history");
                setOrders(res.data);
            } catch (error) {
                console.error("Failed to fetch order history", error);
            }
        };

        fetchHistory();
    }, []);

    return (
        <div className="p-4 max-w-md mx-auto min-h-screen dark:bg-boxdark">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold dark:text-white">📜 Riwayat Pesanan</h2>
                <Link to="/menu/default/default" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                    Kembali ke Menu
                </Link>
            </div>

            <div className="space-y-4">
                {orders.length === 0 && <p className="text-gray-500 dark:text-gray-400">Belum ada riwayat pesanan.</p>}

                {orders.map((order) => (
                    <div
                        key={order._id}
                        className="bg-white dark:bg-meta-4 p-4 rounded-lg shadow border border-gray-200 dark:border-strokedark"
                    >
                        <div className="flex justify-between items-start mb-2">
                            <div>
                                <strong className="block text-lg dark:text-white">Meja: {order.tableId}</strong>
                                <span className="text-sm text-gray-500 dark:text-gray-400">{order.customerName}</span>
                            </div>
                            <span className={`px-2 py-1 text-xs rounded text-white ${order.status === "PAID" ? "bg-yellow-500" :
                                    order.status === "COOKING" ? "bg-blue-500" :
                                        order.status === "DONE" ? "bg-green-500" : "bg-gray-500"
                                }`}>
                                {order.status}
                            </span>
                        </div>
                        <p className="font-bold text-blue-600 dark:text-blue-400">Total: Rp {order.totalPrice.toLocaleString()}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default OrderHistory;
