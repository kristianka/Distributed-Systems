import * as net from "net";

const HOST = "127.0.0.1";
const PORT = 5000;

const server = net.createServer((socket) => {
    console.log("Client connected!");

    socket.on("data", (data) => {
        console.log("Received from client:", data.toString());
        socket.write("Echo: " + data.toString());
    });

    socket.on("close", () => console.log("Client disconnected"));
});

server.listen(PORT, HOST, () => {
    console.log(`Server running at ${HOST}:${PORT}`);
});
