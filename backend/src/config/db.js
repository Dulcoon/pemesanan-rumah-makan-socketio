const mongoose = require("mongoose");

const MONGO_URL = process.env.MONGO_URL;
if (!MONGO_URL) {
    console.error("❌ MONGO_URL is not defined");
    process.exit(1);
}
mongoose.set("strictQuery", false);

const connectDB = async () => {
    try {
        await mongoose.connect(MONGO_URL, {
            serverSelectionTimeoutMS: 5000,
        });
        console.log("✅ MongoDB connected");
        console.log("📦 Connected DB:", mongoose.connection.name);

    } catch (error) {
        console.error("❌ MongoDB connection failed:", error.message);
        process.exit(1);
    }
};

module.exports = connectDB;
