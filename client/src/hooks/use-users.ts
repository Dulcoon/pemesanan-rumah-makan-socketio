import { useState, useEffect } from "react";
import api from "../services/api";

export interface User {
    _id: string;
    name: string;
    email: string;
    role: string;
    image?: string;
}

export const useUsers = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const fetchUsers = async () => {
        setLoading(true);
        try {
            const response = await api.get("/users");
            setUsers(response.data);
            setError("");
        } catch (err: any) {
            setError(err.response?.data?.message || "Failed to fetch users");
        } finally {
            setLoading(false);
        }
    };

    const addUser = async (userData: Partial<User> & { password?: string }) => {
        setLoading(true);
        try {
            const response = await api.post("/auth/register", userData); // Typically add user is register
            setUsers([...users, response.data.user]);
            return response.data;
        } catch (err: any) {
            setError(err.response?.data?.message || "Failed to add user");
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const updateUser = async (id: string, userData: Partial<User>) => {
        setLoading(true);
        try {
            const response = await api.put(`/users/${id}`, userData);
            setUsers(users.map((user) => (user._id === id ? response.data : user)));
            return response.data;
        } catch (err: any) {
            setError(err.response?.data?.message || "Failed to update user");
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const deleteUser = async (id: string) => {
        setLoading(true);
        try {
            await api.delete(`/users/${id}`);
            setUsers(users.filter((user) => user._id !== id));
        } catch (err: any) {
            setError(err.response?.data?.message || "Failed to delete user");
            throw err;
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    return { users, loading, error, fetchUsers, addUser, updateUser, deleteUser };
};
