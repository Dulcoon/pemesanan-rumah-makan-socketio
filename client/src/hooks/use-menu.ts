import { useState, useEffect } from "react";
import api from "../services/api";

export interface Menu {
    _id: string;
    name: string;
    description: string;
    category: string;
    price: number;
    image?: string;
    isAvailable: boolean;
    createdAt?: string;
    updatedAt?: string;
}

export const useMenu = () => {
    const [menus, setMenu] = useState<Menu[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const fetchMenu = async () => {
        setLoading(true);
        try {
            const response = await api.get("/menus");
            setMenu(response.data);
            setError("");
        } catch (err: any) {
            setError(err.response?.data?.message || "Failed to fetch menu");
            console.error("Failed to fetch menu", err);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const fetchMenuById = async (id: string): Promise<Menu> => {
        const response = await api.get(`/menus/${id}`);
        return response.data;
    };

    const addMenu = async (menuData: Record<string, any>, imageFile?: File) => {
        setLoading(true);
        try {
            const formData = new FormData();
            formData.append("name", menuData.name);
            formData.append("description", menuData.description);
            formData.append("price", String(menuData.price));
            formData.append("category", menuData.category);
            if (menuData.isAvailable !== undefined) {
                formData.append("isAvailable", String(menuData.isAvailable));
            }
            if (imageFile) {
                formData.append("image", imageFile);
            }

            const response = await api.post("/menus", formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });
            setMenu([...menus, response.data]);
            return response.data;
        } catch (err: any) {
            setError(err.response?.data?.message || "Failed to add menu");
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const updateMenu = async (id: string, menuData: Record<string, any>, imageFile?: File) => {
        setLoading(true);
        try {
            const formData = new FormData();
            if (menuData.name) formData.append("name", menuData.name);
            if (menuData.description) formData.append("description", menuData.description);
            if (menuData.price !== undefined) formData.append("price", String(menuData.price));
            if (menuData.category) formData.append("category", menuData.category);
            if (menuData.isAvailable !== undefined) formData.append("isAvailable", String(menuData.isAvailable));
            if (imageFile) {
                formData.append("image", imageFile);
            }

            const response = await api.put(`/menus/${id}`, formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });
            setMenu(menus.map((menu) => (menu._id === id ? response.data : menu)));
            return response.data;
        } catch (err: any) {
            setError(err.response?.data?.message || "Failed to update menu");
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const deleteMenu = async (id: string) => {
        setLoading(true);
        try {
            await api.delete(`/menus/${id}`);
            setMenu(menus.filter((menu) => menu._id !== id));
        } catch (err: any) {
            setError(err.response?.data?.message || "Failed to delete menu");
            throw err;
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMenu();
    }, []);

    return { menus, loading, error, fetchMenu, fetchMenuById, addMenu, updateMenu, deleteMenu };
};
