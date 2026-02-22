import { useEffect, useState, useMemo } from "react";
import { useParams, Link } from "react-router";
import api from "../../services/api";
import MenuCard from "../../components/menu/MenuCard";
import { useCart } from "../../context/CartContext";
import { useTheme } from "../../context/ThemeContext";

interface Menu {
    _id: string;
    name: string;
    price: number;
    description?: string;
    category?: string;
    image?: string;
    isAvailable: boolean;
    [key: string]: any;
}

const CATEGORIES = [
    { label: "Semua", value: "ALL" },
    { label: "Main Course", value: "MAIN COURSE" },
    { label: "Appetizer", value: "APPETIZER" },
    { label: "Drink", value: "DRINK" },
    { label: "Dessert", value: "DESSERT" },
];

const MenuPage = () => {
    const { restaurantId, tableId } = useParams();
    const { setTableId, items, totalPrice } = useCart();
    const { theme, toggleTheme } = useTheme();
    const [menus, setMenus] = useState<Menu[]>([]);
    const [search, setSearch] = useState("");
    const [activeCategory, setActiveCategory] = useState("ALL");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setTableId(tableId || null);
    }, [tableId]);

    useEffect(() => {
        setLoading(true);
        api.get("/menus")
            .then((res) => setMenus(res.data))
            .finally(() => setLoading(false));
    }, []);

    const totalCartItems = items.reduce((sum, item) => sum + item.qty, 0);

    const filteredMenus = useMemo(() => {
        return menus.filter((menu) => {
            const matchesSearch =
                menu.name.toLowerCase().includes(search.toLowerCase()) ||
                (menu.description || "").toLowerCase().includes(search.toLowerCase());
            const matchesCategory =
                activeCategory === "ALL" || menu.category === activeCategory;
            return matchesSearch && matchesCategory;
        });
    }, [menus, search, activeCategory]);

    return (
        <div
            className="min-h-screen relative flex flex-col transition-colors duration-300"
            style={{ fontFamily: "'Work Sans', sans-serif" }}
        >
            {/* Background pattern */}
            <div className="fixed inset-0 bg-[#fcfaf8] dark:bg-[#221810] -z-10" />
            <div
                className="fixed inset-0 -z-10 opacity-100 dark:opacity-50"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ee7c2b' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                }}
            />

            {/* ===== STICKY HEADER ===== */}
            <header className="sticky top-0 z-50 bg-[#fcfaf8]/95 dark:bg-[#221810]/95 backdrop-blur-sm border-b border-[#f3ece7] dark:border-white/10 shadow-sm transition-all duration-300">
                <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-14 sm:h-16">
                        {/* Logo & Brand */}
                        <div className="flex items-center gap-2 sm:gap-3">
                            <div className="bg-[#ee7c2b]/10 p-1.5 sm:p-2 rounded-lg">
                                <span className="material-symbols-outlined text-[#ee7c2b] text-xl sm:text-2xl">restaurant_menu</span>
                            </div>
                            <div>
                                <h1 className="font-bold text-base sm:text-xl tracking-tight text-[#3e2723] dark:text-white leading-none">
                                    Omah Heritage
                                </h1>
                                <p className="text-[10px] sm:text-xs text-[#8d6e63] dark:text-gray-400 font-medium">
                                    Authentic Javanese Cuisine
                                </p>
                            </div>
                        </div>

                        {/* Desktop: Table Info + Actions */}
                        <div className="hidden sm:flex items-center gap-3">
                            {/* Dark Mode Toggle */}
                            <button
                                onClick={toggleTheme}
                                className="p-2 text-[#8d6e63] dark:text-gray-400 hover:text-[#ee7c2b] dark:hover:text-[#ee7c2b] transition-colors rounded-lg hover:bg-[#ee7c2b]/5"
                                aria-label="Toggle dark mode"
                            >
                                <span className="material-symbols-outlined">
                                    {theme === "dark" ? "light_mode" : "dark_mode"}
                                </span>
                            </button>
                            <div className="flex items-center gap-2 bg-white dark:bg-white/5 border border-[#ede0d4] dark:border-white/10 rounded-full px-4 py-1.5 shadow-sm">
                                <span className="material-symbols-outlined text-[#ee7c2b] text-sm">table_restaurant</span>
                                <span className="text-sm font-bold text-[#3e2723] dark:text-white">
                                    Meja {tableId || "-"}
                                </span>
                            </div>
                            <Link
                                to="/order-history"
                                className="p-2 text-[#8d6e63] dark:text-gray-400 hover:text-[#ee7c2b] dark:hover:text-[#ee7c2b] transition-colors"
                            >
                                <span className="material-symbols-outlined">history</span>
                            </Link>
                        </div>

                        {/* Mobile: Table Badge + Dark Toggle + History */}
                        <div className="sm:hidden flex items-center gap-1.5">
                            <button
                                onClick={toggleTheme}
                                className="p-1.5 text-[#8d6e63] dark:text-gray-400 hover:text-[#ee7c2b] transition-colors"
                                aria-label="Toggle dark mode"
                            >
                                <span className="material-symbols-outlined text-xl">
                                    {theme === "dark" ? "light_mode" : "dark_mode"}
                                </span>
                            </button>
                            <Link
                                to="/order-history"
                                className="p-1.5 text-[#8d6e63] dark:text-gray-400 hover:text-[#ee7c2b] transition-colors"
                            >
                                <span className="material-symbols-outlined text-xl">history</span>
                            </Link>
                            <div className="bg-[#ee7c2b]/10 rounded-lg px-2.5 py-1">
                                <span className="text-xs font-bold text-[#ee7c2b]">Meja {tableId || "-"}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* ===== MAIN CONTENT ===== */}
            <main className="flex-grow w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 pb-28 sm:pb-32">
                {/* Welcome Message */}
                <div className="mb-5 sm:mb-8 text-center sm:text-left">
                    <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#3e2723] dark:text-white mb-0.5 sm:mb-1">
                        Sugeng Rawuh,
                    </h2>
                    <p className="text-sm sm:text-base text-[#8d6e63] dark:text-gray-400">
                        Silahkan pilih menu favorit Anda hari ini.
                    </p>
                </div>

                {/* Search & Filter — Sticky */}
                <div className="sticky top-14 sm:top-16 z-40 bg-[#fcfaf8]/95 dark:bg-[#221810]/95 backdrop-blur-sm py-3 sm:py-4 -mx-3 px-3 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-between items-stretch sm:items-center w-full">
                        {/* Search Bar */}
                        <div className="w-full sm:max-w-md relative group">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <span className="material-symbols-outlined text-[#8d6e63] group-focus-within:text-[#ee7c2b] transition-colors text-xl">search</span>
                            </div>
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Cari menu (Gudeg, Sate...)"
                                className="block w-full pl-10 pr-3 py-2 sm:py-2.5 border-none rounded-xl leading-5 bg-white dark:bg-white/5 text-[#3e2723] dark:text-white placeholder-[#8d6e63] focus:outline-none focus:ring-2 focus:ring-[#ee7c2b]/50 shadow-sm ring-1 ring-[#ede0d4] dark:ring-white/10 text-sm transition-shadow"
                            />
                        </div>

                        {/* Category Chips */}
                        <div className="w-full sm:w-auto overflow-x-auto no-scrollbar -mx-3 px-3 sm:mx-0 sm:px-0">
                            <div className="flex space-x-2 sm:space-x-3 pb-1">
                                {CATEGORIES.map((cat) => (
                                    <button
                                        key={cat.value}
                                        onClick={() => setActiveCategory(cat.value)}
                                        className={`whitespace-nowrap px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold transition-all active:scale-95 ${activeCategory === cat.value
                                            ? "bg-[#ee7c2b] text-white shadow-md shadow-[#ee7c2b]/20"
                                            : "bg-white dark:bg-white/5 text-[#3e2723] dark:text-gray-300 border border-[#ede0d4] dark:border-white/10 hover:bg-[#ee7c2b]/5 hover:border-[#ee7c2b]/30"
                                            }`}
                                    >
                                        {cat.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Loading state */}
                {loading && (
                    <div className="flex items-center justify-center py-20">
                        <div className="text-center">
                            <div className="w-12 h-12 mx-auto mb-4 border-4 border-[#ee7c2b]/20 border-t-[#ee7c2b] rounded-full animate-spin"></div>
                            <p className="text-[#8d6e63] dark:text-gray-400">Memuat menu...</p>
                        </div>
                    </div>
                )}

                {/* Empty state */}
                {!loading && filteredMenus.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-20">
                        <span className="material-symbols-outlined text-6xl text-[#ee7c2b]/30 mb-4">
                            search_off
                        </span>
                        <p className="text-[#8d6e63] dark:text-gray-400 text-lg font-medium">
                            Menu tidak ditemukan
                        </p>
                        <p className="text-[#8d6e63]/70 dark:text-gray-500 text-sm mt-1">
                            Coba cari dengan kata kunci lain
                        </p>
                    </div>
                )}

                {/* Menu Grid */}
                {!loading && filteredMenus.length > 0 && (
                    <div className="mt-4 sm:mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6">
                        {filteredMenus.map((menu) => (
                            <MenuCard key={menu._id} menu={menu} />
                        ))}
                    </div>
                )}
            </main>

            {/* ===== FLOATING CART BUTTON ===== */}
            {totalCartItems > 0 && (
                <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50">
                    {/* Mobile: compact cart pill */}
                    <Link
                        to="/cart"
                        className="sm:hidden group flex items-center gap-2 bg-[#3e2723] dark:bg-[#ee7c2b] text-white pl-3 pr-4 py-3 rounded-full shadow-xl shadow-black/20 active:scale-95 transition-all duration-300"
                    >
                        <div className="relative">
                            <span className="material-symbols-outlined text-xl">shopping_cart</span>
                            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[9px] font-bold h-4 w-4 flex items-center justify-center rounded-full border-[1.5px] border-[#3e2723] dark:border-[#ee7c2b]">
                                {totalCartItems}
                            </span>
                        </div>
                        <div className="flex flex-col items-start">
                            <span className="text-[10px] font-medium text-white/80 leading-tight">Total</span>
                            <span className="text-sm font-bold leading-tight">
                                Rp {totalPrice.toLocaleString("id-ID")}
                            </span>
                        </div>
                        <span className="material-symbols-outlined text-lg">
                            arrow_forward
                        </span>
                    </Link>
                    {/* Desktop: larger cart pill */}
                    <Link
                        to="/cart"
                        className="hidden sm:flex group items-center gap-3 bg-[#3e2723] dark:bg-[#ee7c2b] text-white pl-4 pr-6 py-4 rounded-full shadow-xl shadow-black/20 hover:scale-105 transition-all duration-300"
                    >
                        <div className="relative">
                            <span className="material-symbols-outlined text-2xl">shopping_cart</span>
                            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full border-2 border-[#3e2723] dark:border-[#ee7c2b]">
                                {totalCartItems}
                            </span>
                        </div>
                        <div className="flex flex-col items-start">
                            <span className="text-xs font-medium text-white/80">Total</span>
                            <span className="text-base font-bold">
                                Rp {totalPrice.toLocaleString("id-ID")}
                            </span>
                        </div>
                        <span className="material-symbols-outlined ml-2 group-hover:translate-x-1 transition-transform">
                            arrow_forward
                        </span>
                    </Link>
                </div>
            )}
        </div>
    );
};

export default MenuPage;
