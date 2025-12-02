// Array para armazenar os itens cadastrados
let itensCadastrados = [];

// Função para adicionar item
function cadastrarItem() {
    // Capturar valores dos campos
    const nome = document.getElementById('nome-item').value.trim();
    const descricao = document.getElementById('descricao-item').value.trim();
    const preco = document.getElementById('preco-item').value.trim();
    const categoria = document.getElementById('categoria-item').value;

    // Validação dos campos
    if (!nome) {
        alert('Por favor, preencha o nome do item!');
        return;
    }

    if (!descricao) {
        alert('Por favor, preencha a descrição do item!');
        return;
    }

    if (!preco || parseFloat(preco) <= 0) {
        alert('Por favor, insira um preço válido!');
        return;
    }

    if (!categoria) {
        alert('Por favor, selecione uma categoria!');
        return;
    }

    // Criar objeto do item
    const item = {
        id: Date.now(), // ID único baseado no timestamp
        nome: nome,
        descricao: descricao,
        preco: parseFloat(preco),
        categoria: categoria
    };

    // Adicionar ao array
    itensCadastrados.push(item);

    // Limpar os campos do formulário
    document.getElementById('nome-item').value = '';
    document.getElementById('descricao-item').value = '';
    document.getElementById('preco-item').value = '';
    document.getElementById('categoria-item').value = '';

    // Atualizar a lista na tela
    listarItens();

    // Feedback visual
    alert('Item cadastrado com sucesso!');
}

// Função para listar os itens
function listarItens() {
    const listaContainer = document.getElementById('lista-container');

    // Verificar se há itens cadastrados
    if (itensCadastrados.length === 0) {
        listaContainer.innerHTML = '<p class="lista-vazia">Nenhum item cadastrado ainda. Adicione seu primeiro item!</p>';
        return;
    }

    // Construir HTML com os itens
    let html = '';
    
    itensCadastrados.forEach(item => {
        html += `
            <div class="item-cadastrado">
                <h4>${item.nome}</h4>
                <p class="item-info"><strong>Descrição:</strong> ${item.descricao}</p>
                <p class="item-info"><strong>Categoria:</strong> ${item.categoria}</p>
                <p class="item-preco">R$ ${item.preco.toFixed(2)}</p>
                <button class="btn-remover" onclick="removerItem(${item.id})">Remover Item</button>
            </div>
        `;
    });

    listaContainer.innerHTML = html;
}

// Função para remover um item
function removerItem(id) {
    if (confirm('Tem certeza que deseja remover este item?')) {
        // Filtrar o array removendo o item com o id especificado
        itensCadastrados = itensCadastrados.filter(item => item.id !== id);
        
        // Atualizar a lista
        listarItens();
        
        alert('Item removido com sucesso!');
    }
}

// Event listener para o botão de cadastrar
document.addEventListener('DOMContentLoaded', function() {
    const btnCadastrar = document.getElementById('btn-cadastrar');
    
    btnCadastrar.addEventListener('click', cadastrarItem);

    // Permitir cadastrar ao pressionar Enter nos campos de texto
    const camposTexto = ['nome-item', 'descricao-item', 'preco-item'];
    
    camposTexto.forEach(campoId => {
        const campo = document.getElementById(campoId);
        campo.addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                event.preventDefault();
                cadastrarItem();
            }
        });
    });

    // Smooth scroll para os links de navegação
    const links = document.querySelectorAll('nav a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Função para formatar preço em tempo real
document.addEventListener('DOMContentLoaded', function() {
    const precoInput = document.getElementById('preco-item');
    
    precoInput.addEventListener('input', function() {
        // Garantir que apenas números e ponto decimal sejam aceitos
        this.value = this.value.replace(/[^0-9.]/g, '');
    });
});
