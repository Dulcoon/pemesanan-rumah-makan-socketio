import { Link } from "react-router";

export default function HomeCustomer() {
    return (
        <div className="flex flex-col items-center justify-center h-screen bg-gray-100 dark:bg-boxdark p-4">
            <h1 className="text-3xl font-bold mb-4 text-gray-800 dark:text-white text-center">
                Selamat Datang di Restoran Kami
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mb-8 text-center max-w-md">
                Silakan pindai QR Code di meja Anda untuk memesan menu favorit kami.
            </p>
            <Link to="/menu/default/default">
                <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg shadow-lg transition duration-200">
                    Pesan Sekarang (Demo)
                </button>
            </Link>
        </div>
    );
}