async function salvar(){

    const nomeInput = document.getElementById("nome")
    const emailInput = document.getElementById("email")

    const nome = nomeInput.value
    const email = emailInput.value

    await fetch("/users",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({nome,email})
    })

    // limpar inputs
    nomeInput.value = ""
    emailInput.value = ""

    listar()
}

async function listar(){

    const res = await fetch("/users")
    const users = await res.json()

    const lista = document.getElementById("lista")
    lista.innerHTML=""

    users.forEach(u=>{
        const li = document.createElement("li")
        li.innerText = u.nome + " - " + u.email
        lista.appendChild(li)
    })

}