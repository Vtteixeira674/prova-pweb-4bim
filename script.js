
const botao = document.getElementById("botao")
const nome = document.getElementById("nome")
const cpf = document.getElementById("cpf")
const email = document.getElementById("email")
const data = document.getElementById("data")
const curso = document.getElementById("curso")
const turno = document.getElementById("Turno")
const regulamentos = document.getElementById("regulamentos")


botao.addEventListener("submit", (event) =>{
    event.preventDefault()
    if(nome.textContent.length < 3 && nome.textContent.includes(" ")){
        nome.classList.add("sucesso")
    } else {
        nome.classList.add("erro")
    }
    if(cpf.textContent.length == 11 ){
        cpf.classList.add("sucesso")
    } else {
        cpf.classList.add("erro")
    }
    if(email.textContent.includes("@") && email.textContent.includes(".")){
        email.classList.add("sucesso")
    } else {
        email.classList.add("erro")
    }
    if(data.value ){
        nome.classList.add("sucesso")
    } else {
        nome.classList.add("erro")
    }
    if(nome.textContent.length < 3 && nome.textContent.includes(" ")){
        nome.classList.add("sucesso")
    } else {
        nome.classList.add("erro")
    }
    if(nome.textContent.length < 3 && nome.textContent.includes(" ")){
        nome.classList.add("sucesso")
    } else {
        nome.classList.add("erro")
    }
    if(nome.textContent.length < 3 && nome.textContent.includes(" ")){
        nome.classList.add("sucesso")
    } else {
        nome.classList.add("erro")
    }
})
