const botoesMais = document.querySelectorAll('.mais');
const botoesMenos = document.querySelectorAll('.menos');
const botoesAdicionar = document.querySelectorAll('.adicionar');
const itensCarrinho = document.getElementById('itens');
const totalCarrinho = document.getElementById('total');
let carrinho = [];


// Botão de aumentar quantidade no card
botoesMais.forEach((btn) => {
  btn.addEventListener('click', () => {
    let qtd = btn.parentElement.querySelector('.qtd');
    qtd.textContent = parseInt(qtd.textContent) + 1;
  });
});


// Botão de diminuir quantidade no card (agora pode ir até 0)
botoesMenos.forEach((btn) => {
  btn.addEventListener('click', () => {
    let qtd = btn.parentElement.querySelector('.qtd');
    let valorAtual = parseInt(qtd.textContent);


    if (valorAtual > 0) {
      qtd.textContent = valorAtual - 1;
    }
  });
});


// Botão de adicionar ao carrinho
botoesAdicionar.forEach((btn) => {
  btn.addEventListener('click', () => {
    const card = btn.parentElement;
    const nome = card.getAttribute('data-nome');
    const preco = parseFloat(card.getAttribute('data-preco'));
    const qtd = parseInt(card.querySelector('.qtd').textContent);


    // Se a quantidade for 0, não adiciona
    if (qtd === 0) {
      alert("Escolha uma quantidade maior que 0 para adicionar ao carrinho.");
      return;
    }


    // Verifica se o item já existe no carrinho
    const itemExistente = carrinho.find(item => item.nome === nome);
    if (itemExistente) {
      itemExistente.qtd += qtd;
    } else {
      carrinho.push({ nome, preco, qtd });
    }


    atualizarCarrinho();
  });
});


// Função para atualizar o carrinho
function atualizarCarrinho() {
  itensCarrinho.innerHTML = '';
  let total = 0;


  carrinho.forEach((item, index) => {
    itensCarrinho.innerHTML += `
      <div class="item-carrinho">
        <span>${item.nome}</span>
        <div class="controle-qtd">
          <button class="menos-carrinho" data-index="${index}">−</button>
          <span class="qtd-carrinho">${item.qtd}</span>
          <button class="mais-carrinho" data-index="${index}">+</button>
        </div>
        <span>R$ ${(item.preco * item.qtd).toFixed(2)}</span>
        <button class="remover" data-index="${index}">
          <img width="15" height="15" src="https://img.icons8.com/ios-glyphs/15/filled-trash.png" alt="Remover"/>
        </button>
      </div>
    `;
    total += item.preco * item.qtd;
  });


  // Atualiza total
  totalCarrinho.textContent = `Total: R$ ${total.toFixed(2)}`;


  // Eventos dos botões dinâmicos do carrinho
  document.querySelectorAll('.remover').forEach(btn => {
    btn.addEventListener('click', () => {
      let idx = btn.getAttribute('data-index');
      carrinho.splice(idx, 1);
      atualizarCarrinho();
    });
  });


  document.querySelectorAll('.mais-carrinho').forEach(btn => {
    btn.addEventListener('click', () => {
      let idx = btn.getAttribute('data-index');
      carrinho[idx].qtd++;
      atualizarCarrinho();
    });
  });


  document.querySelectorAll('.menos-carrinho').forEach(btn => {
    btn.addEventListener('click', () => {
      let idx = btn.getAttribute('data-index');
      if (carrinho[idx].qtd > 1) {
        carrinho[idx].qtd--;
      } else {
        carrinho.splice(idx, 1); // se chegar a 0, remove do carrinho
      }
      atualizarCarrinho();
    });
  });
}


// Alternar entre PIX e Cartão
const radios = document.querySelectorAll('input[name="pagamento"]');
const formPix = document.getElementById('form-pix');
const formCartao = document.getElementById('form-cartao');


radios.forEach(r => {
  r.addEventListener('change', () => {
    if (r.value === 'pix') {
      formPix.style.display = 'block';
      formCartao.style.display = 'none';
    } else {
      formPix.style.display = 'none';
      formCartao.style.display = 'block';
    }
  });
});


// Finalizar compra
document.getElementById('finalizar').addEventListener('click', () => {
  if (carrinho.length === 0) {
    alert('Seu carrinho está vazio!');
    return;
  }
  alert('Compra finalizada com sucesso! Obrigado.');
  carrinho = [];
  atualizarCarrinho();
});


// Botão de logout
document.getElementById('logout').addEventListener('click', () => {
  if (confirm('Deseja realmente sair?')) {
    alert('Você saiu da loja. Até logo!');
    window.location.href = 'index.html'; // ou página de login
  }
});
