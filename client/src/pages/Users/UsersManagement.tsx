import { useState } from "react";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import ComponentCard from "../../components/common/ComponentCard";
import PageMeta from "../../components/common/PageMeta";
import { Table, TableBody, TableCell, TableHeader, TableRow } from "../../components/ui/table";
import Badge from "../../components/ui/badge/Badge";
import { useUsers, User } from "../../hooks/use-users";
import { Modal } from "../../components/ui/modal";

export default function UsersManagement() {
    const { users, loading, error, addUser, updateUser, deleteUser } = useUsers();
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const [isEdit, setIsEdit] = useState<boolean>(false);
    const [currentUser, setCurrentUser] = useState<Partial<User> & { password?: string }>({});

    const openAddModal = () => {
        setIsEdit(false);
        setCurrentUser({ name: "", email: "", role: "USER", password: "" });
        setIsModalOpen(true);
    };

    const openEditModal = (user: User) => {
        setIsEdit(true);
        setCurrentUser({ ...user, password: "" }); // Password empty on edit unless changed
        setIsModalOpen(true);
    };

    const handleSave = async () => {
        try {
            if (isEdit && currentUser._id) {
                await updateUser(currentUser._id, currentUser);
            } else {
                await addUser(currentUser);
            }
            setIsModalOpen(false);
        } catch (err) {
            console.error("Failed to save user", err);
            alert("Failed to save user");
        }
    };

    const handleDelete = async (id: string) => {
        if (confirm("Are you sure you want to delete this user?")) {
            try {
                await deleteUser(id);
            } catch (err) {
                console.error("Failed to delete user", err);
                alert("Failed to delete user");
            }
        }
    };

    return (
        <>
            <PageMeta
                title="Users Management | TailAdmin"
                description="Manage users in the system."
            />
            <PageBreadcrumb pageTitle="Users Management" />

            <div className="space-y-6">
                <div className="flex justify-end">
                    <button
                        onClick={openAddModal}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                    >
                        + Add User
                    </button>
                </div>

                <ComponentCard title="Users List">
                    {loading && <p className="p-4 text-center">Loading...</p>}
                    {error && <p className="p-4 text-center text-red-500">{error}</p>}

                    {!loading && !error && (
                        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
                            <div className="max-w-full overflow-x-auto">
                                <Table>
                                    <TableHeader className="border-b border-gray-100 dark:border-white/[0.05]">
                                        <TableRow>
                                            <TableCell isHeader className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">User</TableCell>
                                            <TableCell isHeader className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">Email</TableCell>
                                            <TableCell isHeader className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">Role</TableCell>
                                            <TableCell isHeader className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">Actions</TableCell>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
                                        {users.map((user: User) => (
                                            <TableRow key={user._id}>
                                                <TableCell className="px-5 py-4 sm:px-6 text-start">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-10 h-10 overflow-hidden rounded-full bg-gray-200">
                                                            {user.image ? (
                                                                <img width={40} height={40} src={user.image} alt={user.name} />
                                                            ) : (
                                                                <span className="flex items-center justify-center h-full text-lg font-bold text-gray-500">{user.name.charAt(0)}</span>
                                                            )}
                                                        </div>
                                                        <div>
                                                            <span className="block font-medium text-gray-800 text-theme-sm dark:text-white/90">{user.name}</span>
                                                        </div>
                                                    </div>
                                                </TableCell>
                                                <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">{user.email}</TableCell>
                                                <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                                                    <Badge size="sm" color={user.role === "ADMIN" ? "success" : user.role === "CASHIER" ? "warning" : "error"}>
                                                        {user.role}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell className="px-4 py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                                                    <div className="flex gap-2">
                                                        <button onClick={() => openEditModal(user)} className="text-blue-500 hover:text-blue-700">Edit</button>
                                                        <button onClick={() => handleDelete(user._id)} className="text-red-500 hover:text-red-700">Delete</button>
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

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} className="max-w-lg p-6">
                <h3 className="text-lg font-bold mb-4 dark:text-white">{isEdit ? "Edit User" : "Add User"}</h3>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1 dark:text-white">Name</label>
                        <input
                            type="text"
                            value={currentUser.name || ""}
                            onChange={(e) => setCurrentUser({ ...currentUser, name: e.target.value })}
                            className="w-full p-2 border rounded dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1 dark:text-white">Email</label>
                        <input
                            type="email"
                            value={currentUser.email || ""}
                            onChange={(e) => setCurrentUser({ ...currentUser, email: e.target.value })}
                            className="w-full p-2 border rounded dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1 dark:text-white">Password</label>
                        <input
                            type="password"
                            placeholder={isEdit ? "Leave blank to keep current" : ""}
                            value={currentUser.password || ""}
                            onChange={(e) => setCurrentUser({ ...currentUser, password: e.target.value })}
                            className="w-full p-2 border rounded dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1 dark:text-white">Role</label>
                        <select
                            value={currentUser.role || "USER"}
                            onChange={(e) => setCurrentUser({ ...currentUser, role: e.target.value })}
                            className="w-full p-2 border rounded dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                        >
                            <option value="USER">User</option>
                            <option value="ADMIN">Admin</option>
                            <option value="CASHIER">Cashier</option>
                        </select>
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
