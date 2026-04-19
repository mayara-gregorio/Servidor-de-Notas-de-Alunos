import { WebSocketServer } from "ws";
import  {gerarList}  from "../files/index.js";

const server = new WebSocketServer({port:3000})

const list = gerarList(5000)

server.on("connection", (socket) => {
    console.log("conectado ao cliente com sucesso")
    socket.send(JSON.stringify(list))

    socket.on("close", ()=>{
        console.log("Cliente Desconectado!")
    })
})

server.on("listening", () =>{
    console.log("Server running in port 3000")
})