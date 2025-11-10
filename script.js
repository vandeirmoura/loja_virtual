let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];

function adicionarAoCarrinho(produto, preco) {
  carrinho.push({ nome: produto, preco });
  salvarCarrinho();
  atualizarCarrinho();
}

function removerItem(index) {
  carrinho.splice(index, 1);
  salvarCarrinho();
  atualizarCarrinho();
}

function atualizarCarrinho() {
  const quantidade = document.getElementById('quantidade');
  const lista = document.getElementById('itens');
  const total = document.getElementById('total');

  quantidade.textContent = carrinho.length;
  lista.innerHTML = '';

  let soma = 0;

  carrinho.forEach((item, index) => {
    soma += item.preco;

    const li = document.createElement('li');
    li.innerHTML = `
      ${item.nome} - R$ ${item.preco.toFixed(2)}
      <button onclick="removerItem(${index})">Remover</button>
    `;
    lista.appendChild(li);
  });

  total.textContent = `Total: R$ ${soma.toFixed(2)}`;
}

function salvarCarrinho() {
  localStorage.setItem('carrinho', JSON.stringify(carrinho));
}

function finalizarCompra() {
  if (carrinho.length === 0) {
    alert("Seu carrinho está vazio!");
    return;
  }

  const confirmacao = confirm("Deseja finalizar a compra?");
  if (confirmacao) {
    carrinho = [];
    salvarCarrinho();
    atualizarCarrinho();
    alert("Compra finalizada com sucesso! Obrigado.");
  }
}

// Carrega o carrinho ao iniciar
atualizarCarrinho();




