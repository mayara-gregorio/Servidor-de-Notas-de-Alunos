import WebSocket from "ws";

const client = new WebSocket("ws://localhost:3000")

client.on("open", () => {
    console.log("Conexão estabelecida")
})

client.on("message", (data) => {
    const dataParse = JSON.parse(data)
    console.log(dataParse)
    client.close()
})

client.on("close", () => {
    console.log("Desconectado do Servidor")
})