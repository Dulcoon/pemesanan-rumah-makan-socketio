import { useEffect, useState } from "react";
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

interface OrderItem {
    name: string;
    qty: number;
    price: number;
}

interface Order {
    _id: string;
    tableId: string;
    customerName: string;
    items: OrderItem[];
    totalPrice: number;
    status: string;
    createdAt: string;
}

const CashierOrderHistory = () => {
    const [orders, setOrders] = useState<Order[]>([]);

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const res = await api.get("/orders/history");
                setOrders(res.data);
            } catch (error) {
                console.error("Failed to fetch order history:", error);
            }
        };

        fetchHistory();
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
                title="Riwayat Pesanan | Resto App"
                description="View order history."
            />
            <div className="p-4 mx-auto max-w-(--breakpoint-2xl) md:p-6 2xl:p-10">
                <div className="flex flex-col gap-4 mb-6 sm:flex-row sm:items-center sm:justify-between">
                    <h2 className="text-title-md2 font-semibold text-gray-800 dark:text-white/90">
                        📜 Riwayat Pesanan
                    </h2>
                    <Link to="/kasir">
                        <Button variant="outline" size="sm">
                            Kembali ke Dashboard
                        </Button>
                    </Link>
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
                                        Nama Pelanggan
                                    </TableCell>
                                    <TableCell isHeader className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                                        Total
                                    </TableCell>
                                    <TableCell isHeader className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                                        Status
                                    </TableCell>
                                </TableRow>
                            </TableHeader>
                            <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
                                {orders.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={4} className="py-8 text-center text-gray-500 dark:text-gray-400">
                                            Belum ada riwayat
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    orders.map((order) => (
                                        <TableRow key={order._id}>
                                            <TableCell className="px-4 py-3 text-start text-theme-sm">
                                                <span className="font-medium text-gray-800 dark:text-white/90">
                                                    Meja {order.tableId}
                                                </span>
                                            </TableCell>
                                            <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                                                {order.customerName}
                                            </TableCell>
                                            <TableCell className="px-4 py-3 text-start text-theme-sm">
                                                <span className="text-gray-800 dark:text-white/90">
                                                    Rp {order.totalPrice.toLocaleString()}
                                                </span>
                                            </TableCell>
                                            <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                                                <Badge size="sm" color={getStatusBadgeColor(order.status)}>
                                                    {order.status}
                                                </Badge>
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

export default CashierOrderHistory;
