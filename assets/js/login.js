import { usuarios } from "./bd.js"


function verificarCredenciais() {
  const loginDigitado = document.getElementById("login").value.trim()
  const senhaDigitada = document.getElementById("senha").value

  if (!loginDigitado || !senhaDigitada) {
    mostrarErro("Preencha todos os campos!")
    return
  }

  const encontrado = usuarios.find(
    u => u.login === loginDigitado && u.senha === senhaDigitada
  )

  if (encontrado) {
    const usuarioCorrente = {
      id:    encontrado.id,
      nome:  encontrado.nome,
      login: encontrado.login,
      senha: encontrado.senha,
      email: encontrado.email
    }
    sessionStorage.setItem("usuarioCorrente", JSON.stringify(usuarioCorrente))
    window.location.href = "./index.html"
  } else {
    mostrarErro("Login ou senha incorretos!")
  }
}

function mostrarErro(msg) {
  const el = document.getElementById("mensagem-erro")
  if (!el) return
  el.textContent = msg
  el.classList.remove("escondido")
}

document.addEventListener("DOMContentLoaded", () => {
  
  if (sessionStorage.getItem("usuarioCorrente")) {
    window.location.href = "./index.html"
    return
  }

  const form = document.getElementById("form-login")
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault()
      verificarCredenciais()
    })
  }
})