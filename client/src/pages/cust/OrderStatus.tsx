import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import api from "../../services/api";

const socket = io("http://localhost:5000");

// Define Order interface
interface Order {
    _id: string;
    tableId: string;
    status: string;
    items: any[];
    totalPrice: number;
    // Add other fields as necessary
}

const OrderStatus = () => {
    const [order, setOrder] = useState<Order | null>(null);
    const orderId = localStorage.getItem("orderId");

    useEffect(() => {
        if (!orderId) return;

        // Fetch initial data
        const fetchOrder = async () => {
            try {
                const res = await api.get(`/orders/by-order-id/${orderId}`);
                setOrder(res.data);
            } catch (err) {
                console.error("Failed to fetch order", err);
            }
        };

        fetchOrder();
    }, [orderId]);

    useEffect(() => {
        socket.on("order:update", (updatedOrder: Order) => {
            if (updatedOrder._id === orderId || (updatedOrder as any).orderId === orderId) { // Check flexible id matching
                setOrder(updatedOrder);
            }
        });

        return () => {
            socket.off("order:update");
        };
    }, [orderId]);

    if (!order) return <div className="p-4 text-center dark:text-white">Menunggu data order...</div>;

    return (
        <div className="p-4 max-w-md mx-auto min-h-screen dark:bg-gray-900">
            <h2 className="text-2xl font-bold mb-4 dark:text-white">📦 Status Pesanan</h2>

            <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow space-y-4 border border-gray-200 dark:border-gray-700">
                <p className="dark:text-white"><strong>Meja:</strong> {order.tableId}</p>
                <div className="flex items-center gap-2">
                    <span className="font-bold dark:text-white">Status:</span>
                    <span className={`px-2 py-1 rounded text-white text-sm ${order.status === "PAID" ? "bg-yellow-500" :
                        order.status === "COOKING" ? "bg-blue-500" :
                            order.status === "DONE" ? "bg-green-500" : "bg-gray-500"
                        }`}>
                        {order.status}
                    </span>
                </div>

                <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700">
                    {order.status === "PAID" && <p className="text-yellow-600 dark:text-yellow-400">Menunggu diproses...</p>}
                    {order.status === "COOKING" && <p className="text-blue-600 dark:text-blue-400">Sedang dimasak 👨‍🍳</p>}
                    {order.status === "DONE" && <p className="text-green-600 dark:text-green-400">Pesanan siap diambil 🍽️</p>}
                </div>
            </div>
        </div>
    );
};

export default OrderStatus;
