import express from "express"
import UserController from "./controller/UserController.js"

const app = express()
const controller = new UserController()

app.use(express.json())
app.use(express.static("public"))

app.post("/users",(req,res)=>{
    controller.salvar(req,res)
})

app.get("/users",(req,res)=>{
    controller.listar(req,res)
})

app.listen(3000,()=>{
    console.log("Servidor rodando na porta 3000")
})