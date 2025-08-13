let totalProdutos = 0;
limpar ();

function adicionar () {
    let produto = document.getElementById('produto').value;
    let quantidadeProduto = document.getElementById('quantidade').value;

    // Verificar se o produto selecionado é válido
    if (!produto || produto.trim() === '') {
        alert('Produto inválido. Por favor, insira um produto.');
        return;
    }

    // Verificar se a quantidade inserida é válida
    if (isNaN(quantidadeProduto) || quantidadeProduto <= 0) {
        alert('Quantidade inválida. Por favor, insira um número maior que zero.');
        return;
    }

    let nomeProduto = produto.split('-')[0];
    let valorUnitario = produto.split('R$')[1];
    
    let precoTotal = quantidadeProduto * valorUnitario;
    
    let produtoCarrinho = document.getElementById('lista-produtos');
    produtoCarrinho.innerHTML = produtoCarrinho.innerHTML + `<section class="carrinho__produtos__produto">
    <span class="texto-azul">${quantidadeProduto} </span>${nomeProduto}
    <span class="texto-azul">${precoTotal}</span></section>`;

    totalProdutos = totalProdutos + precoTotal;
    let campoTotal = document.getElementById('valor-total');
    campoTotal.textContent = `R$ ${totalProdutos}`;

    document.getElementById('quantidade').value = '';
}

function limpar () {
    totalProdutos = 0;
    document.getElementById('lista-produtos').innerHTML = '';
    document.getElementById('valor-total').textContent = 'R$ 0,00';
}