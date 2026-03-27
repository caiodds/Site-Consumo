const API_BASE = "https://primeira-api-2.onrender.com";

const API_GET = `${API_BASE}/`;          
const API_PRODUTO = `${API_BASE}/produto`; 

let produtosGlobais = []; // 🔥 guarda os produtos

// 🔥 GET
async function carregarProdutos() {
  try {
    const res = await fetch(API_GET);
    const produtos = await res.json();

    produtosGlobais = produtos; // salva globalmente
    renderizarProdutos(produtos);

  } catch (error) {
    console.error("Erro ao buscar produtos:", error);
  }
}

// 🔥 renderiza lista
function renderizarProdutos(produtos) {
  const lista = document.getElementById("lista");
  lista.innerHTML = "";

  produtos.forEach(p => {
    const li = document.createElement("li");

    li.innerHTML = `
      <strong>${p.nome}</strong> - R$ ${p.preco}
      <button onclick="editarProduto(${p.id})">✏️ Editar</button>
      <button class="delete" onclick="deletarProduto(${p.id})">🗑️ Deletar</button>
    `;

    lista.appendChild(li);
  });
}

// 🔎 FILTRO (BUSCA)
function filtrarProdutos() {
  const termo = document.getElementById("busca").value.toLowerCase();

  const filtrados = produtosGlobais.filter(p =>
    p.nome.toLowerCase().includes(termo)
  );

  renderizarProdutos(filtrados);
}

// 🔥 POST
async function criarProduto() {
  const nome = document.getElementById("nome").value;
  const preco = document.getElementById("preco").value;

  if (!nome || !preco) {
    alert("Preencha todos os campos!");
    return;
  }

  try {
    await fetch(API_PRODUTO, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        nome,
        preco: Number(preco)
      })
    });

    document.getElementById("nome").value = "";
    document.getElementById("preco").value = "";

    carregarProdutos();

  } catch (error) {
    console.error("Erro ao criar produto:", error);
  }
}

// 🔥 PUT
async function editarProduto(id) {
  const novoNome = prompt("Novo nome:");
  const novoPreco = prompt("Novo preço:");

  if (!novoNome || !novoPreco) return;

  try {
    await fetch(`${API_PRODUTO}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        nome: novoNome,
        preco: Number(novoPreco)
      })
    });

    carregarProdutos();

  } catch (error) {
    console.error("Erro ao editar produto:", error);
  }
}

// 🔥 DELETE
async function deletarProduto(id) {
  const confirmar = confirm("Tem certeza que deseja deletar?");

  if (!confirmar) return;

  try {
    await fetch(`${API_PRODUTO}/${id}`, {
      method: "DELETE"
    });

    carregarProdutos();

  } catch (error) {
    console.error("Erro ao deletar produto:", error);
  }
}

// carregar ao abrir
carregarProdutos();