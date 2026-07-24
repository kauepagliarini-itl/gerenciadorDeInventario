// =============================================
// PEDIDO DO CLIENTE: O sistema deve ter no mínimo
// 6 itens pré-cadastrados, misturando jogos e filmes
// =============================================

var inventario = [
    // ITEM 1 - JOGO + LANÇAMENTO + COM ESTOQUE
    {
        titulo: "The Last of Us Part II",
        tipo: "Jogo",
        preco: 149.90,
        quantidadeEstoque: 5,
        lancamento: true
    },
    // ITEM 2 - FILME + CATÁLOGO + ESGOTADO
    {
        titulo: "Oppenheimer",
        tipo: "Filme",
        preco: 59.90,
        quantidadeEstoque: 0,       // ← estoque zerado (esgotado)
        lancamento: false
    },
    // ITEM 3 - JOGO + LANÇAMENTO + COM ESTOQUE
    {
        titulo: "God of War Ragnarök",
        tipo: "Jogo",
        preco: 199.90,
        quantidadeEstoque: 3,
        lancamento: true
    },
    // ITEM 4 - FILME + CATÁLOGO + COM ESTOQUE
    {
        titulo: "Duna Parte 2",
        tipo: "Filme",
        preco: 49.90,
        quantidadeEstoque: 8,
        lancamento: false
    },
    // ITEM 5 - JOGO + LANÇAMENTO + ESGOTADO
    {
        titulo: "Spider-Man 2",
        tipo: "Jogo",
        preco: 249.90,
        quantidadeEstoque: 0,       // ← estoque zerado (esgotado)
        lancamento: true
    },
    // ITEM 6 - FILME + CATÁLOGO + COM ESTOQUE
    {
        titulo: "Matrix Resurrections",
        tipo: "Filme",
        preco: 39.90,
        quantidadeEstoque: 4,
        lancamento: false
    }

];
// ✅ ENTREGUE: 6 itens (3 jogos + 3 filmes), com estoque zerado e lançamentos

// =============================================
// PEDIDO: Preço formatado em Real (R$)
// =============================================
function formatarPreco(valor) {
    return 'R$ ' + valor.toFixed(2).replace('.', ',');
}
// ✅ ENTREGUE: Exibe R$ 149,90 em vez de 149.9

// =============================================
// PEDIDO: Cards com estilização condicional
// - ESGOTADO: fundo acinzentado e destaque vermelho
// - LANÇAMENTO: borda dourada (se não estiver esgotado)
// =============================================
function criarCard(item) {
    var card = document.createElement('div');
    card.className = 'item-card';

    // REGRA DE ESTILIZAÇÃO CONDICIONAL
    // Primeiro verifico se está esgotado...
    if (item.quantidadeEstoque === 0) {
        card.classList.add('esgotado');     // ← fundo cinza, texto esmaecido
    }
    // Se NÃO está esgotado E é lançamento...
    else if (item.lancamento === true) {
        card.classList.add('lancamento');   // ← borda dourada, destaque
    }
    // Se não é nenhum dos dois → card padrão
    // ✅ ENTREGUE: 3 condições (esgotado, lançamento, normal)

    // Texto que aparece no card
    var statusEstoque = item.quantidadeEstoque === 0 ? 'ESGOTADO' : 'Disponível';
    var statusLancamento = item.lancamento ? '🌟 Lançamento' : '📚 Catálogo';

    // Monto o HTML do card
    card.innerHTML =
        '<h3>' + item.titulo + '</h3>' +
        '<p><strong>Tipo:</strong> ' + item.tipo + '</p>' +
        '<p><strong>Preço:</strong> ' + formatarPreco(item.preco) + '</p>' +
        '<p><strong>Estoque:</strong> ' + item.quantidadeEstoque + ' unidades (' + statusEstoque + ')</p>' +
        '<p><strong>Status:</strong> ' + statusLancamento + '</p>' +
        // Botão de remover - cada card tem o seu
        '<button onclick="removerItem(' + inventario.indexOf(item) + ')">🗑️ Remover do Inventário</button>';

    return card; // Devolvo o card pronto para ser colocado na tela
}

// =============================================
// PEDIDO: Renderização dinâmica dos cards
// PEDIDO: Filtros combinados (texto + tipo + estoque)
// PEDIDO: Mensagem quando nenhum item for encontrado
// =============================================
function renderizarCards() {
    var container = document.getElementById('cardsContainer');
    container.innerHTML = ''; // Limpo a tela antes de recriar

    // Pego os valores atuais dos 3 filtros
    var termoBusca = document.getElementById('buscaTitulo').value.toLowerCase();
    var filtroTipo = document.getElementById('filtroTipo').value;
    var filtroEstoque = document.getElementById('filtroEstoque').value;

    // FILTROS COMBINADOS: os 3 funcionam juntos
    var itensFiltrados = inventario.filter(function (item) {

        // FILTRO 1: busca por texto no título
        // includes() encontra letras no meio da palavra
        var matchTitulo = item.titulo.toLowerCase().includes(termoBusca);

        // FILTRO 2: tipo (Jogo, Filme ou Todos)
        var matchTipo = filtroTipo === 'Todos' || item.tipo === filtroTipo;

        // FILTRO 3: estoque (Em estoque, Esgotado ou Todos)
        var matchEstoque = true;
        if (filtroEstoque === 'Em estoque') {
            matchEstoque = item.quantidadeEstoque > 0;
        } else if (filtroEstoque === 'Esgotado') {
            matchEstoque = item.quantidadeEstoque === 0;
        }

        // Só passa se os 3 filtros forem verdadeiros
        return matchTitulo && matchTipo && matchEstoque;
    });
    // ✅ ENTREGUE: Filtros combinados funcionando simultaneamente

    // Se não achou nada → mensagem
    if (itensFiltrados.length === 0) {
        container.innerHTML = '<div class="mensagem-vazia">Nenhum item encontrado com os filtros selecionados.</div>';
    }
    // Se achou → cria um card para cada item
    else {
        itensFiltrados.forEach(function (item) {
            container.appendChild(criarCard(item));
        });
    }
    // ✅ ENTREGUE: Mensagem de "nenhum item" quando filtro não encontra nada
}

// =============================================
// PEDIDO: Botão remover item do inventário
// =============================================
function removerItem(index) {

    Swal.fire({
        title: "Você deseja remover este item?",
        showDenyButton: true,
        showCancelButton: false,
        confirmButtonText: "Remover",
        denyButtonText: `Não remover`
    }).then((result) => {
        /* Read more about isConfirmed, isDenied below */
        if (result.isConfirmed) {
            inventario.splice(index, 1); // Remove 1 item na posição clicada
            Swal.fire("Item Removido!", "", "success");
            renderizarCards();           // Atualiza a tela imediatamente

        } else if (result.isDenied) Swal.fire("Item continua no inventário", "", "info");
    });


}
// ✅ ENTREGUE: Remove do array e atualiza a lista sem recarregar a página

// =============================================
// PEDIDO: Filtros devem atualizar a lista automaticamente
// =============================================
document.getElementById('buscaTitulo').addEventListener('input', renderizarCards);
document.getElementById('filtroTipo').addEventListener('change', renderizarCards);
document.getElementById('filtroEstoque').addEventListener('change', renderizarCards);
// ✅ ENTREGUE: A cada tecla digitada ou seleção alterada, a lista atualiza sozinha

// =============================================
// PEDIDO: Formulário de cadastro com 4 validações
// PEDIDO: Lançamento → estoque 10 | Catálogo → estoque 1
// PEDIDO: Limpar formulário após cadastro
// PEDIDO: Mensagem de sucesso ao cadastrar
// =============================================
document.getElementById('formItem').addEventListener('submit', function (evento) {
    // Impede o comportamento padrão do formulário, que seria recarregar a página ao enviar. Assim eu controlo tudo via JavaScript sem perder os dados da tela.
    evento.preventDefault();

    // Pego os valores digitados
    var titulo = document.getElementById('titulo').value.trim();
    var preco = parseFloat(document.getElementById('preco').value);
    var tipoSelecionado = document.querySelector('input[name="tipo"]:checked');
    var ehLancamento = document.getElementById('lancamento').checked;
    var mensagemDiv = document.getElementById('mensagemForm');


    // VALIDAÇÃO 1: Título não pode estar vazio e mínimo 3 caracteres
    if (titulo.length < 3) {
        mensagemDiv.innerHTML = '<p class="erro">O título deve conter pelo menos 3 caracteres.</p>';
        return; // Para aqui, não deixa cadastrar
    }
    // ✅ ENTREGUE: Validação de título

    // VALIDAÇÃO 2: Preço maior que zero e menor ou igual a R$ 999,99
    if (isNaN(preco) || preco <= 0 || preco > 999.99) {
        mensagemDiv.innerHTML = '<p class="erro">Informe um preço válido entre R$ 0,01 e R$ 999,99.</p>';
        return;
    }
    // ✅ ENTREGUE: Validação de preço

    // VALIDAÇÃO 3: Pelo menos um tipo selecionado (Jogo ou Filme)
    if (!tipoSelecionado) {
        mensagemDiv.innerHTML = '<p class="erro">Selecione o tipo do produto: Jogo ou Filme.</p>';
        return;
    }
    // ✅ ENTREGUE: Validação de tipo

    // Se passou em todas as validações, crio o novo item
    var novoItem = {
        titulo: titulo,
        tipo: tipoSelecionado.value,
        preco: preco,
        // VALIDAÇÃO 4 (regra especial):
        // Se for lançamento → estoque começa com 10
        // Se for catálogo → estoque começa com 1
        quantidadeEstoque: ehLancamento ? 10 : 1,
        lancamento: ehLancamento
    };
    // ✅ ENTREGUE: Checkbox define estoque inicial (10 ou 1)

    // BIBLIOTECA SWEET ALERT2
    Swal.fire({
        position: "center",
        icon: "Item cadastrado com Sucesso",
        title: "Item cadastrado com Sucesso!",
        showConfirmButton: false,
        timer: 1500
    });
    inventario.push(novoItem);  // Adiciono no final do array
    renderizarCards();          // Atualizo a tela
    document.getElementById('formItem').reset(); // Limpo o formulário
    mensagemDiv.innerHTML = '<p class="sucesso">✅ Produto adicionado ao inventário com sucesso!</p>';
    // ✅ ENTREGUE: Mensagem de sucesso + formulário limpo

    // A mensagem de sucesso some depois de 3 segundos
    setTimeout(function () {
        mensagemDiv.innerHTML = '';
    }, 3000);
});

// =============================================
// PEDIDO: Ao carregar a página, mostrar os cards
// =============================================
window.onload = function () {
    renderizarCards();
};
// ✅ ENTREGUE: Cards aparecem automaticamente ao abrir a página

