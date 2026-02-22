import { useCart } from "../../context/CartContext";

const API_BASE = "http://localhost:5000";

interface MenuCardProps {
    menu: {
        _id: string;
        name: string;
        price: number;
        description?: string;
        category?: string;
        image?: string;
        isAvailable: boolean;
        [key: string]: any;
    };
}

const MenuCard = ({ menu }: MenuCardProps) => {
    const { addToCart } = useCart();
    const isAvailable = menu.isAvailable;

    // Resolve image URL
    const imageUrl = menu.image
        ? menu.image.startsWith("http")
            ? menu.image
            : `${API_BASE}${menu.image}`
        : null;

    return (
        <>
            {/* ===== MOBILE: Horizontal Card (visible < sm) ===== */}
            <div
                className={`sm:hidden rounded-2xl shadow-sm transition-all duration-300 overflow-hidden border ${isAvailable
                        ? "bg-white dark:bg-[#2a1e16] active:shadow-md border-[#f3ece7] dark:border-white/5"
                        : "bg-gray-50 dark:bg-white/5 border-gray-200 dark:border-white/10 opacity-80"
                    }`}
            >
                <div className="flex">
                    {/* Image (left side) */}
                    <div className={`relative w-28 min-w-[7rem] flex-shrink-0 ${!isAvailable ? "grayscale" : ""}`}>
                        {imageUrl ? (
                            <img
                                src={imageUrl}
                                alt={menu.name}
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            <div className="w-full h-full bg-gradient-to-br from-[#ee7c2b]/20 to-[#ee7c2b]/5 dark:from-[#ee7c2b]/10 dark:to-transparent flex items-center justify-center min-h-[7rem]">
                                <span className="material-symbols-outlined text-[#ee7c2b]/40 text-4xl">restaurant</span>
                            </div>
                        )}
                        {!isAvailable && (
                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                                <div className="bg-red-600 text-white px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide shadow-lg rotate-[-10deg]">
                                    Habis
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Content (right side) */}
                    <div className="flex-1 p-3 flex flex-col justify-between min-w-0">
                        <div>
                            <h3
                                className={`font-bold text-base leading-tight line-clamp-1 ${isAvailable ? "text-[#3e2723] dark:text-white" : "text-gray-500 dark:text-gray-400"
                                    }`}
                            >
                                {menu.name}
                            </h3>
                            <p
                                className={`text-xs line-clamp-2 mt-1 ${isAvailable ? "text-[#8d6e63] dark:text-gray-400" : "text-gray-400 dark:text-gray-500"
                                    }`}
                            >
                                {menu.description || "Menu lezat dari dapur kami."}
                            </p>
                        </div>
                        <div className="flex items-center justify-between mt-2">
                            <span className={`font-bold text-base ${isAvailable ? "text-[#ee7c2b]" : "text-gray-500"}`}>
                                Rp {menu.price.toLocaleString("id-ID")}
                            </span>
                            <button
                                disabled={!isAvailable}
                                onClick={() => addToCart(menu)}
                                className={`rounded-lg w-8 h-8 flex items-center justify-center transition-transform ${isAvailable
                                        ? "bg-[#ee7c2b] hover:bg-[#d96616] text-white shadow-md shadow-[#ee7c2b]/30 active:scale-90"
                                        : "bg-gray-200 dark:bg-white/10 text-gray-400 cursor-not-allowed"
                                    }`}
                            >
                                <span className="material-symbols-outlined text-xl">
                                    {isAvailable ? "add" : "block"}
                                </span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* ===== DESKTOP/TABLET: Vertical Card (visible >= sm) ===== */}
            <div
                className={`hidden sm:flex group rounded-2xl shadow-sm transition-all duration-300 overflow-hidden flex-col h-full border ${isAvailable
                        ? "bg-white dark:bg-[#2a1e16] hover:shadow-lg hover:shadow-[#ee7c2b]/10 border-[#f3ece7] dark:border-white/5"
                        : "bg-gray-50 dark:bg-white/5 border-gray-200 dark:border-white/10 opacity-80"
                    }`}
            >
                {/* Image */}
                <div className={`relative aspect-[4/3] overflow-hidden ${!isAvailable ? "grayscale" : ""}`}>
                    {imageUrl ? (
                        <img
                            src={imageUrl}
                            alt={menu.name}
                            className={`w-full h-full object-cover ${isAvailable ? "group-hover:scale-105 transition-transform duration-500" : ""
                                }`}
                        />
                    ) : (
                        <div className="w-full h-full bg-gradient-to-br from-[#ee7c2b]/20 to-[#ee7c2b]/5 dark:from-[#ee7c2b]/10 dark:to-transparent flex items-center justify-center">
                            <span className="material-symbols-outlined text-[#ee7c2b]/40 text-6xl">restaurant</span>
                        </div>
                    )}
                    {/* Sold out overlay */}
                    {!isAvailable && (
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                            <div className="bg-red-600 text-white px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wide shadow-lg rotate-[-10deg]">
                                Habis / Sold Out
                            </div>
                        </div>
                    )}
                </div>

                {/* Content */}
                <div className="p-4 flex flex-col flex-grow">
                    <h3
                        className={`font-bold text-lg mb-2 line-clamp-1 ${isAvailable ? "text-[#3e2723] dark:text-white" : "text-gray-500 dark:text-gray-400"
                            }`}
                    >
                        {menu.name}
                    </h3>
                    <p
                        className={`text-sm line-clamp-2 mb-4 flex-grow ${isAvailable ? "text-[#8d6e63] dark:text-gray-400" : "text-gray-400 dark:text-gray-500"
                            }`}
                    >
                        {menu.description || "Menu lezat dari dapur kami."}
                    </p>

                    {/* Price + Button */}
                    <div
                        className={`flex items-center justify-between mt-auto pt-3 border-t border-dashed ${isAvailable ? "border-[#ede0d4] dark:border-white/10" : "border-gray-200 dark:border-white/5"
                            }`}
                    >
                        <div className="flex flex-col">
                            <span
                                className={`text-xs ${isAvailable ? "text-[#8d6e63] dark:text-gray-500" : "text-gray-400"
                                    }`}
                            >
                                Harga
                            </span>
                            <span className={`font-bold text-lg ${isAvailable ? "text-[#ee7c2b]" : "text-gray-500"}`}>
                                Rp {menu.price.toLocaleString("id-ID")}
                            </span>
                        </div>
                        <button
                            disabled={!isAvailable}
                            onClick={() => addToCart(menu)}
                            className={`rounded-lg w-10 h-10 flex items-center justify-center transition-transform ${isAvailable
                                    ? "bg-[#ee7c2b] hover:bg-[#d96616] text-white shadow-lg shadow-[#ee7c2b]/30 active:scale-90"
                                    : "bg-gray-200 dark:bg-white/10 text-gray-400 cursor-not-allowed"
                                }`}
                        >
                            <span className="material-symbols-outlined">
                                {isAvailable ? "add" : "block"}
                            </span>
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default MenuCard;
