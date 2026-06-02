var usuarioLogado = JSON.parse(sessionStorage.getItem("usuarioCorrente"))

if (!usuarioLogado) {
  window.location.href = "./login.html"
}


const lista   = document.getElementById("lista-favoritos")
const nenhum  = document.getElementById("nenhum-favorito")

const favIds  = getFavoritos(usuarioLogado.id)
const produtosFav = data.produtos.filter(p => favIds.includes(p.id))

function formatPrice(preco) {
  return "R$ " + preco.toFixed(2)
}

if (produtosFav.length === 0) {
  nenhum.style.display = "block"
} else {
  produtosFav.forEach(produto => {
    const col = document.createElement("div")
    col.className = "col-12 col-md-4 mb-4"

    col.innerHTML = `
      <div class="card bg-dark text-white h-100">
        <img src="${produto.imagem}" class="card-img-top" style="height:220px; object-fit:cover;">
        <div class="card-body text-center">
          <h5 class="card-title">${produto.nome}</h5>
          <p class="card-text text-secondary">${produto.descricao}</p>
          <p><strong>${formatPrice(produto.preco)}</strong></p>
          <div class="d-flex justify-content-center align-items-center gap-2">
            <a href="detalhes.html?id=${produto.id}" class="btn btn-danger btn-sm">Ver detalhes</a>
            <button class="btn-desfavoritar" data-id="${produto.id}">
  Remover
</button>
          </div>
        </div>
      </div>
    `

    lista.appendChild(col)
  })
}


document.addEventListener("click", (e) => {
  const btn = e.target.closest(".btn-desfavoritar")
  if (!btn) return

  const id = parseInt(btn.dataset.id)
  const atual = getFavoritos(usuarioLogado.id)
  const nova  = atual.filter(f => f !== id)
  salvarFavoritos(usuarioLogado.id, nova)

  btn.closest(".col-12").remove()

  const restantes = document.querySelectorAll("#lista-favoritos .col-12")
  if (restantes.length === 0) nenhum.style.display = "block"
})