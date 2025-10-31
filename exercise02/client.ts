import * as net from "net";

const HOST = "127.0.0.1";
const PORT = 5000;

const client = new net.Socket();

client.connect(PORT, HOST, () => {
    console.log("Connected to server");
    client.write("Hello server!");
});

client.on("data", (data) => {
    console.log("Received from server:", data.toString());
    client.destroy(); // close the connection after receiving echo
});

client.on("close", () => console.log("Connection closed"));
