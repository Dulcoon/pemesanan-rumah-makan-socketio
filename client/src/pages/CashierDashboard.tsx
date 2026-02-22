import { useEffect, useState } from "react";
import io from "socket.io-client";
import api from "../services/api";
import PageMeta from "../components/common/PageMeta";
import Badge from "../components/ui/badge/Badge";
import Button from "../components/ui/button/Button";
import {
    Table,
    TableBody,
    TableCell,
    TableHeader,
    TableRow,
} from "../components/ui/table";
import { Link } from "react-router";

// Initialize socket connection
const socket = io("http://localhost:5000");

interface OrderItem {
    name: string;
    qty: number;
    price: number;
}

interface Order {
    _id: string;
    tableId: string;
    items: OrderItem[];
    totalPrice: number;
    status: string;
    createdAt: string;
}

const CashierDashboard = () => {
    const [orders, setOrders] = useState<Order[]>([]);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        window.location.href = "/signin";
    };

    const updateStatus = async (id: string, status: string) => {
        try {
            await api.patch(`/orders/${id}/status`, { status });
        } catch {
            alert("Gagal update status");
        }
    };

    // ✅ Fetch active orders saat load
    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const res = await api.get("/orders/active");
                setOrders(res.data);
            } catch (error) {
                console.error("Failed to fetch orders:", error);
            }
        };

        fetchOrders();
    }, []);

    // ✅ Realtime listener
    useEffect(() => {
        socket.on("order:new", (order: Order) => {
            setOrders((prev) => [order, ...prev]);
        });

        socket.on("order:update", (updatedOrder: Order) => {
            if (updatedOrder.status === "DONE") {
                // 🔥 Hilangkan dari dashboard jika selesai
                setOrders((prev) => prev.filter((o) => o._id !== updatedOrder._id));
            } else {
                setOrders((prev) =>
                    prev.map((o) => (o._id === updatedOrder._id ? updatedOrder : o))
                );
            }
        });

        return () => {
            socket.off("order:new");
            socket.off("order:update");
        };
    }, []);

    const getStatusBadgeColor = (status: string) => {
        switch (status) {
            case "PENDING":
                return "warning";
            case "PAID":
                return "info";
            case "COOKING":
                return "primary";
            case "DONE":
                return "success";
            default:
                return "light";
        }
    };

    return (
        <>
            <PageMeta
                title="Cashier Dashboard | Resto App"
                description="Monitor and manage orders."
            />
            <div className="p-4 mx-auto max-w-(--breakpoint-2xl) md:p-6 2xl:p-10">
                <div className="flex flex-col gap-4 mb-6 sm:flex-row sm:items-center sm:justify-between">
                    <h2 className="text-title-md2 font-semibold text-black dark:text-white">
                        Dashboard Kasir
                    </h2>
                    <div className="flex gap-4">
                        <Link to="/history">
                            <Button variant="outline" size="sm">
                                Riwayat Pesanan
                            </Button>
                        </Link>
                        <Button variant="primary" size="sm" onClick={handleLogout}>
                            Logout
                        </Button>
                    </div>
                </div>

                <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
                    <div className="max-w-full overflow-x-auto">
                        <Table>
                            <TableHeader className="border-b border-gray-100 dark:border-white/[0.05]">
                                <TableRow>
                                    <TableCell isHeader className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                                        Meja
                                    </TableCell>
                                    <TableCell isHeader className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                                        Pesanan
                                    </TableCell>
                                    <TableCell isHeader className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                                        Total
                                    </TableCell>
                                    <TableCell isHeader className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                                        Status
                                    </TableCell>
                                    <TableCell isHeader className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                                        Aksi
                                    </TableCell>
                                </TableRow>
                            </TableHeader>
                            <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
                                {orders.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={5} className="py-8 text-center text-gray-500">
                                            Tidak ada pesanan aktif
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    orders.map((order) => (
                                        <TableRow key={order._id}>
                                            <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                                                <h5 className="font-medium text-gray-800 dark:text-white/90">
                                                    Meja {order.tableId}
                                                </h5>
                                            </TableCell>
                                            <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                                                <ul className="flex flex-col gap-1">
                                                    {order.items.map((item, i) => (
                                                        <li key={i} className="text-sm">
                                                            {item.name} <span className="text-gray-500">x {item.qty}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </TableCell>
                                            <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                                                <p className="text-gray-800 dark:text-white/90">
                                                    Rp {order.totalPrice.toLocaleString()}
                                                </p>
                                            </TableCell>
                                            <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                                                <Badge color={getStatusBadgeColor(order.status)}>
                                                    {order.status}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                                                <div className="flex items-center space-x-3.5">
                                                    {order.status === "PAID" && (
                                                        <Button
                                                            size="sm"
                                                            variant="primary"
                                                            onClick={() => updateStatus(order._id, "COOKING")}
                                                        >
                                                            Mulai Masak
                                                        </Button>
                                                    )}
                                                    {order.status === "COOKING" && (
                                                        <Button
                                                            size="sm"
                                                            variant="primary"
                                                            // color="success" // Button doesn't support color prop, variants are primary/outline
                                                            className="bg-success-500 hover:bg-success-600 border-success-500" // Custom overwrite if needed or add success variant to Button component
                                                            onClick={() => updateStatus(order._id, "DONE")}
                                                        >
                                                            Selesai
                                                        </Button>
                                                    )}
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </div>
                </div>
            </div>
        </>
    );
};

export default CashierDashboard;
