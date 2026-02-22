require("dotenv").config();

const app = require("./app");
const connectDB = require("./config/db");
const http = require("http");
const { initSocket } = require("./socket");

const PORT = process.env.PORT || 5000;

// connect db
connectDB();

// create http server
const server = http.createServer(app);

// init socket
initSocket(server);

// START SERVER (WAJIB pakai server.listen)
server.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});
