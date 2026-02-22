import { useState } from "react";
import { useNavigate } from "react-router";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import ComponentCard from "../../components/common/ComponentCard";
import PageMeta from "../../components/common/PageMeta";
import { Table, TableBody, TableCell, TableHeader, TableRow } from "../../components/ui/table";
import Badge from "../../components/ui/badge/Badge";
import { useMenu, Menu } from "../../hooks/use-menu";
import { Modal } from "../../components/ui/modal";

const API_BASE = "http://localhost:5000";

export default function MenuManagement() {
    const { menus, loading, error, addMenu, deleteMenu } = useMenu();
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const [currentMenu, setCurrentMenu] = useState<{
        name?: string;
        price?: string;
        description?: string;
        category?: string;
        isAvailable?: boolean;
    }>({});
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const navigate = useNavigate();

    const openAddModal = () => {
        setCurrentMenu({ name: "", price: "", description: "", category: "", isAvailable: true });
        setImageFile(null);
        setImagePreview(null);
        setIsModalOpen(true);
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setImageFile(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleSave = async () => {
        try {
            const menuData = {
                ...currentMenu,
                price: Number(currentMenu.price),
            };

            await addMenu(menuData, imageFile || undefined);
            setIsModalOpen(false);
        } catch (err) {
            console.error("Failed to save menu", err);
            alert("Failed to save menu");
        }
    };

    const handleDelete = async (id: string) => {
        if (confirm("Are you sure you want to delete this menu?")) {
            try {
                await deleteMenu(id);
            } catch (err) {
                console.error("Failed to delete menu", err);
                alert("Failed to delete menu");
            }
        }
    };

    return (
        <>
            <PageMeta
                title="Menu Management | TailAdmin"
                description="Manage menu in the system."
            />
            <PageBreadcrumb pageTitle="Menu Management" />

            <div className="space-y-6">
                <div className="flex justify-end">
                    <button
                        onClick={openAddModal}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                    >
                        + Add Menu
                    </button>
                </div>

                <ComponentCard title="Menu List">
                    {loading && <p className="p-4 text-center">Loading...</p>}
                    {error && <p className="p-4 text-center text-red-500">{error}</p>}

                    {!loading && !error && (
                        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
                            <div className="max-w-full overflow-x-auto">
                                <Table>
                                    <TableHeader className="border-b border-gray-100 dark:border-white/[0.05]">
                                        <TableRow>
                                            <TableCell isHeader className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">Product Name</TableCell>
                                            <TableCell isHeader className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">Category</TableCell>
                                            <TableCell isHeader className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">Price</TableCell>
                                            <TableCell isHeader className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">Status</TableCell>
                                            <TableCell isHeader className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">Actions</TableCell>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
                                        {menus.map((menu: Menu) => (
                                            <TableRow key={menu._id}>
                                                <TableCell className="px-5 py-4 sm:px-6 text-start">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-10 h-10 overflow-hidden rounded-full bg-gray-200 flex-shrink-0">
                                                            {menu.image ? (
                                                                <img
                                                                    width={40}
                                                                    height={40}
                                                                    src={`${API_BASE}${menu.image}`}
                                                                    alt={menu.name}
                                                                    className="w-full h-full object-cover"
                                                                />
                                                            ) : (
                                                                <span className="flex items-center justify-center h-full text-lg font-bold text-gray-500">{menu.name.charAt(0)}</span>
                                                            )}
                                                        </div>
                                                        <div>
                                                            <span className="block font-medium text-gray-800 text-theme-sm dark:text-white/90">{menu.name}</span>
                                                        </div>
                                                    </div>
                                                </TableCell>
                                                <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                                                    <Badge size="sm" color={menu.category === "MAIN COURSE" ? "success" : menu.category === "APPETIZER" ? "info" : menu.category === "DRINK" ? "primary" : "warning"}>
                                                        {menu.category}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                                                    IDR {menu.price.toLocaleString("id-ID")}
                                                </TableCell>
                                                <TableCell className="px-4 py-3 text-start">
                                                    <Badge size="sm" color={menu.isAvailable ? "success" : "error"}>
                                                        {menu.isAvailable ? "Available" : "Unavailable"}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell className="px-4 py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                                                    <div className="flex gap-2">
                                                        <button
                                                            onClick={() => navigate(`/menu/${menu._id}`)}
                                                            className="inline-flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 dark:text-blue-400 dark:bg-blue-500/10 dark:hover:bg-blue-500/20 transition"
                                                        >
                                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                                                            Detail
                                                        </button>
                                                        <button
                                                            onClick={() => handleDelete(menu._id)}
                                                            className="inline-flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-red-600 bg-red-50 rounded-lg hover:bg-red-100 dark:text-red-400 dark:bg-red-500/10 dark:hover:bg-red-500/20 transition"
                                                        >
                                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                                            Delete
                                                        </button>
                                                    </div>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                        </div>
                    )}
                </ComponentCard>
            </div>

            {/* ADD MENU MODAL */}
            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} className="max-w-lg p-6">
                <h3 className="text-lg font-bold mb-4 dark:text-white">Add Menu</h3>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1 dark:text-white">Name</label>
                        <input
                            type="text"
                            value={currentMenu.name || ""}
                            onChange={(e) => setCurrentMenu({ ...currentMenu, name: e.target.value })}
                            className="w-full p-2 border rounded dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1 dark:text-white">Description</label>
                        <textarea
                            rows={3}
                            value={currentMenu.description || ""}
                            onChange={(e) => setCurrentMenu({ ...currentMenu, description: e.target.value })}
                            className="w-full p-2 border rounded dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1 dark:text-white">Price</label>
                        <input
                            type="number"
                            value={currentMenu.price || ""}
                            onChange={(e) => setCurrentMenu({ ...currentMenu, price: e.target.value })}
                            className="w-full p-2 border rounded dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1 dark:text-white">Category</label>
                        <select
                            value={currentMenu.category || ""}
                            onChange={(e) => setCurrentMenu({ ...currentMenu, category: e.target.value })}
                            className="w-full p-2 border rounded dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                        >
                            <option value="">Select Category</option>
                            <option value="APPETIZER">Appetizer</option>
                            <option value="MAIN COURSE">Main Course</option>
                            <option value="DESSERT">Dessert</option>
                            <option value="DRINK">Drink</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1 dark:text-white">Image</label>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageChange}
                            className="w-full p-2 border rounded dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                        />
                        {imagePreview && (
                            <div className="mt-2">
                                <img src={imagePreview} alt="Preview" className="w-32 h-32 object-cover rounded-lg border" />
                            </div>
                        )}
                    </div>
                    <div className="flex justify-end gap-2 mt-4">
                        <button onClick={() => setIsModalOpen(false)} className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600">Cancel</button>
                        <button onClick={handleSave} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Save</button>
                    </div>
                </div>
            </Modal>
        </>
    );
}
