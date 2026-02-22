const { Server } = require("socket.io");

let io;

const initSocket = (server) => {
    io = new Server(server, {
        cors: {
            origin: "*",
        },
    });

    io.on("connection", (socket) => {
        console.log("🟢 Kasir connected:", socket.id);

        socket.on("disconnect", () => {
            console.log("🔴 Kasir disconnected:", socket.id);
        });

        socket.on("order:update", (updatedOrder) => {
            setOrders((prev) =>
                prev.map((o) =>
                    o._id === updatedOrder._id ? updatedOrder : o
                )
            );
        });

    });
};

const emitNewOrder = (order) => {
    if (io) io.emit("order:new", order);
};

const emitOrderUpdate = (order) => {
    if (io) {
        io.emit("order:update", order);
    }
};


module.exports = { initSocket, emitNewOrder, emitOrderUpdate };
