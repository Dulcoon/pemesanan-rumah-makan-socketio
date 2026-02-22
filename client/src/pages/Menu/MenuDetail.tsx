import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import PageMeta from "../../components/common/PageMeta";
import Badge from "../../components/ui/badge/Badge";
import { useMenu, Menu } from "../../hooks/use-menu";
import { Modal } from "../../components/ui/modal";

const API_BASE = "http://localhost:5000";

export default function MenuDetail() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { fetchMenuById, updateMenu, deleteMenu } = useMenu();

    const [menu, setMenu] = useState<Menu | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Edit modal state
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [editForm, setEditForm] = useState<{
        name?: string;
        price?: string;
        description?: string;
        category?: string;
        isAvailable?: boolean;
    }>({});
    const [editImageFile, setEditImageFile] = useState<File | null>(null);
    const [editImagePreview, setEditImagePreview] = useState<string | null>(null);

    useEffect(() => {
        if (id) {
            loadMenu(id);
        }
    }, [id]);

    const loadMenu = async (menuId: string) => {
        setLoading(true);
        try {
            const data = await fetchMenuById(menuId);
            setMenu(data);
            setError("");
        } catch (err: any) {
            setError("Failed to load menu details");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const openEditModal = () => {
        if (!menu) return;
        setEditForm({
            name: menu.name,
            price: menu.price.toString(),
            description: menu.description,
            category: menu.category,
            isAvailable: menu.isAvailable,
        });
        setEditImageFile(null);
        setEditImagePreview(null);
        setIsEditModalOpen(true);
    };

    const handleEditImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setEditImageFile(file);
            setEditImagePreview(URL.createObjectURL(file));
        }
    };

    const handleUpdate = async () => {
        if (!menu) return;
        try {
            const menuData = {
                ...editForm,
                price: Number(editForm.price),
            };
            const updated = await updateMenu(menu._id, menuData, editImageFile || undefined);
            setMenu(updated);
            setIsEditModalOpen(false);
        } catch (err) {
            console.error("Failed to update menu", err);
            alert("Failed to update menu");
        }
    };

    const handleDelete = async () => {
        if (!menu) return;
        if (confirm("Are you sure you want to delete this menu?")) {
            try {
                await deleteMenu(menu._id);
                navigate("/menu");
            } catch (err) {
                console.error("Failed to delete menu", err);
                alert("Failed to delete menu");
            }
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="text-center">
                    <div className="w-12 h-12 mx-auto mb-4 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
                    <p className="text-gray-500 dark:text-gray-400">Loading menu details...</p>
                </div>
            </div>
        );
    }

    if (error || !menu) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="text-center">
                    <p className="text-red-500 text-lg mb-4">{error || "Menu not found"}</p>
                    <button
                        onClick={() => navigate("/menu")}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                    >
                        ← Back to Menu List
                    </button>
                </div>
            </div>
        );
    }

    return (
        <>
            <PageMeta
                title={`${menu.name} | Menu Detail`}
                description={`Detail for ${menu.name}`}
            />
            <PageBreadcrumb pageTitle="Menu Detail" />

            <div className="space-y-6">
                {/* Back button */}
                <div>
                    <button
                        onClick={() => navigate("/menu")}
                        className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                        Back to Menu List
                    </button>
                </div>

                {/* Main detail card */}
                <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
                    <div className="md:flex">
                        {/* Image section */}
                        <div className="md:w-2/5 lg:w-1/3">
                            <div className="relative aspect-square bg-gray-100 dark:bg-gray-800">
                                {menu.image ? (
                                    <img
                                        src={`${API_BASE}${menu.image}`}
                                        alt={menu.name}
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <div className="flex items-center justify-center h-full">
                                        <div className="text-center">
                                            <svg className="w-16 h-16 mx-auto text-gray-300 dark:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                            </svg>
                                            <p className="mt-2 text-sm text-gray-400 dark:text-gray-500">No image</p>
                                        </div>
                                    </div>
                                )}
                                {/* Availability badge overlay */}
                                <div className="absolute top-4 left-4">
                                    <Badge size="sm" color={menu.isAvailable ? "success" : "error"}>
                                        {menu.isAvailable ? "✓ Available" : "✕ Unavailable"}
                                    </Badge>
                                </div>
                            </div>
                        </div>

                        {/* Info section */}
                        <div className="md:w-3/5 lg:w-2/3 p-6 md:p-8">
                            <div className="flex items-start justify-between mb-4">
                                <div>
                                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                                        {menu.name}
                                    </h1>
                                    <Badge size="sm" color={menu.category === "MAIN COURSE" ? "success" : menu.category === "APPETIZER" ? "info" : menu.category === "DRINK" ? "primary" : "warning"}>
                                        {menu.category}
                                    </Badge>
                                </div>
                            </div>

                            <div className="mb-6">
                                <span className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                                    IDR {menu.price.toLocaleString("id-ID")}
                                </span>
                            </div>

                            <div className="mb-6">
                                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2 dark:text-gray-400">
                                    Description
                                </h3>
                                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                                    {menu.description || "No description available."}
                                </p>
                            </div>

                            {/* Meta info */}
                            <div className="grid grid-cols-2 gap-4 mb-6 p-4 bg-gray-50 rounded-xl dark:bg-white/[0.03]">
                                <div>
                                    <p className="text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">Created</p>
                                    <p className="mt-1 text-sm text-gray-800 dark:text-gray-200">
                                        {menu.createdAt ? new Date(menu.createdAt).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }) : "-"}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">Last Updated</p>
                                    <p className="mt-1 text-sm text-gray-800 dark:text-gray-200">
                                        {menu.updatedAt ? new Date(menu.updatedAt).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }) : "-"}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">Category</p>
                                    <p className="mt-1 text-sm text-gray-800 dark:text-gray-200">{menu.category}</p>
                                </div>
                                <div>
                                    <p className="text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">Status</p>
                                    <p className="mt-1 text-sm text-gray-800 dark:text-gray-200">
                                        {menu.isAvailable ? "Available" : "Unavailable"}
                                    </p>
                                </div>
                            </div>

                            {/* Action buttons */}
                            <div className="flex gap-3">
                                <button
                                    onClick={openEditModal}
                                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition shadow-sm"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                    </svg>
                                    Edit Menu
                                </button>
                                <button
                                    onClick={handleDelete}
                                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-red-600 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 dark:text-red-400 dark:bg-red-500/10 dark:border-red-500/20 dark:hover:bg-red-500/20 transition"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                    </svg>
                                    Delete Menu
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* EDIT MODAL */}
            <Modal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} className="max-w-lg p-6">
                <h3 className="text-lg font-bold mb-4 dark:text-white">Edit Menu</h3>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1 dark:text-white">Name</label>
                        <input
                            type="text"
                            value={editForm.name || ""}
                            onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                            className="w-full p-2 border rounded dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1 dark:text-white">Description</label>
                        <textarea
                            rows={3}
                            value={editForm.description || ""}
                            onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                            className="w-full p-2 border rounded dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1 dark:text-white">Price</label>
                        <input
                            type="number"
                            value={editForm.price || ""}
                            onChange={(e) => setEditForm({ ...editForm, price: e.target.value })}
                            className="w-full p-2 border rounded dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1 dark:text-white">Category</label>
                        <select
                            value={editForm.category || ""}
                            onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
                            className="w-full p-2 border rounded dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                        >
                            <option value="">Select Category</option>
                            <option value="APPETIZER">Appetizer</option>
                            <option value="MAIN COURSE">Main Course</option>
                            <option value="DESSERT">Dessert</option>
                            <option value="DRINK">Drink</option>
                        </select>
                    </div>
                    <div className="flex items-center gap-2">
                        <input
                            type="checkbox"
                            id="isAvailable"
                            checked={editForm.isAvailable ?? true}
                            onChange={(e) => setEditForm({ ...editForm, isAvailable: e.target.checked })}
                            className="w-4 h-4 rounded border-gray-300"
                        />
                        <label htmlFor="isAvailable" className="text-sm font-medium dark:text-white">Available</label>
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1 dark:text-white">Update Image</label>
                        {menu?.image && !editImagePreview && (
                            <div className="mb-2">
                                <p className="text-xs text-gray-500 mb-1">Current image:</p>
                                <img
                                    src={`${API_BASE}${menu.image}`}
                                    alt="Current"
                                    className="w-24 h-24 object-cover rounded-lg border"
                                />
                            </div>
                        )}
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleEditImageChange}
                            className="w-full p-2 border rounded dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                        />
                        {editImagePreview && (
                            <div className="mt-2">
                                <p className="text-xs text-gray-500 mb-1">New image preview:</p>
                                <img src={editImagePreview} alt="Preview" className="w-24 h-24 object-cover rounded-lg border" />
                            </div>
                        )}
                    </div>
                    <div className="flex justify-end gap-2 mt-4">
                        <button onClick={() => setIsEditModalOpen(false)} className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600">Cancel</button>
                        <button onClick={handleUpdate} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Update</button>
                    </div>
                </div>
            </Modal>
        </>
    );
}
