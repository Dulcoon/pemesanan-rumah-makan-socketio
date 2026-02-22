import { createContext, useContext, useState } from "react";

interface CartItem {
    _id: string;
    name: string;
    price: number;
    qty: number;
    restaurantId: string;
}

interface CartContextType {
    items: CartItem[];
    tableId: string | null;
    setTableId: (id: string | null) => void;
    addToCart: (menu: any) => void;
    updateQty: (id: string, qty: number) => void;
    removeItem: (id: string) => void;
    clearCart: () => void;
    totalPrice: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
    const [items, setItems] = useState<CartItem[]>([]);
    const [tableId, setTableId] = useState<string | null>(null);

    const addToCart = (menu: any) => {
        setItems((prev: any) => {
            const existing = prev.find((i: any) => i._id === menu._id);
            if (existing) {
                return prev.map((i: any) =>
                    i._id === menu._id ? { ...i, qty: i.qty + 1 } : i
                );
            }
            return [...prev, { ...menu, qty: 1 }];
        });
    };

    const updateQty = (id: any, qty: any) => {
        if (qty <= 0) {
            removeItem(id);
            return;
        }
        setItems((prev: any) =>
            prev.map((i: any) => (i._id === id ? { ...i, qty } : i))
        );
    };

    const removeItem = (id: any) => {
        setItems((prev: any) => prev.filter((i: any) => i._id !== id));
    };

    const clearCart = () => setItems([]);

    const totalPrice = items.reduce(
        (sum: any, item: any) => sum + item.price * item.qty,
        0
    );

    return (
        <CartContext.Provider
            value={{
                items,
                tableId,
                setTableId,
                addToCart,
                updateQty,
                removeItem,
                clearCart,
                totalPrice,
            }}
        >
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error("useCart must be used within a CartProvider");
    }
    return context;
};
