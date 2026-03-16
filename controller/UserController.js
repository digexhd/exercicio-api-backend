import User from "../model/User.js"

export default class UserController {

    constructor(){
        this.users = []
    }

    salvar(req,res){

        const {nome,email} = req.body

        const user = new User(nome,email)

        this.users.push(user)

        res.json({mensagem:"Usuário salvo"})
    }

    listar(req,res){
        res.json(this.users)
    }

}