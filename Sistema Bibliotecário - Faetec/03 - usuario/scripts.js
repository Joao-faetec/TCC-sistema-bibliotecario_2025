// ========================================
// DADOS DE MATERIAIS
// ========================================

const materiais = [
    {
        id: 1,
        titulo: "Clean Code",
        autor: "Robert C. Martin",
        categoria: "Programação",
        ano: 2008,
        tipo: "Livro Físico",
        disponivel: true,
        capa: "📕"
    },
    {
        id: 2,
        titulo: "Design Patterns",
        autor: "Gang of Four",
        categoria: "Programação",
        ano: 1994,
        tipo: "Livro Físico",
        disponivel: true,
        capa: "📕"
    },
    {
        id: 3,
        titulo: "JavaScript: The Good Parts",
        autor: "Douglas Crockford",
        categoria: "Programação",
        ano: 2008,
        tipo: "E-book",
        disponivel: false,
        capa: "📗"
    },
    {
        id: 4,
        titulo: "Refactoring",
        autor: "Martin Fowler",
        categoria: "Programação",
        ano: 1999,
        tipo: "Livro Físico",
        disponivel: true,
        capa: "📕"
    },
    {
        id: 5,
        titulo: "Python para Análise de Dados",
        autor: "Wes McKinney",
        categoria: "Programação",
        ano: 2012,
        tipo: "E-book",
        disponivel: true,
        capa: "📗"
    },
    {
        id: 6,
        titulo: "O Senhor dos Anéis",
        autor: "J.R.R. Tolkien",
        categoria: "Literatura",
        ano: 1954,
        tipo: "Livro Físico",
        disponivel: true,
        capa: "📘"
    },
    {
        id: 7,
        titulo: "Inteligência Artificial Moderna",
        autor: "Stuart Russell & Peter Norvig",
        categoria: "Inteligência Artificial",
        ano: 2020,
        tipo: "E-book",
        disponivel: true,
        capa: "📗"
    },
    {
        id: 8,
        titulo: "Segurança em Aplicações Web",
        autor: "Andrew Hoffman",
        categoria: "Segurança",
        ano: 2020,
        tipo: "TCC",
        disponivel: false,
        capa: "📙"
    },
    {
        id: 9,
        titulo: "Arquitetura de Microsserviços",
        autor: "Sam Newman",
        categoria: "Programação",
        ano: 2015,
        tipo: "Livro Físico",
        disponivel: true,
        capa: "📕"
    },
    {
        id: 10,
        titulo: "UX Design Moderno",
        autor: "Don Norman",
        categoria: "Design",
        ano: 2013,
        tipo: "E-book",
        disponivel: true,
        capa: "📗"
    },
    {
        id: 11,
        titulo: "Banco de Dados Distribuídos",
        autor: "Martin Kleppmann",
        categoria: "Programação",
        ano: 2017,
        tipo: "Livro Físico",
        disponivel: true,
        capa: "📕"
    },
    {
        id: 12,
        titulo: "Desenvolvimento Ágil com Scrum",
        autor: "Ken Schwaber",
        categoria: "Gestão",
        ano: 2004,
        tipo: "TCC",
        disponivel: true,
        capa: "📙"
    }
];

// ========================================
// ESTADO DA APLICAÇÃO
// ========================================

let appState = {
    visualizacao: 'grade', // 'grade' ou 'lista'
    busca: '',
    filtrosTipo: [],
    filtroCategoria: '',
    filtroDisponibilidade: '',
    ordenarPor: 'relevancia',
    materiaisfiltrados: [...materiais]
};

// ========================================
// ELEMENTOS DO DOM
// ========================================

const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const availabilityFilter = document.getElementById('availabilityFilter');
const sortFilter = document.getElementById('sortFilter');
const gridViewBtn = document.getElementById('gridViewBtn');
const listViewBtn = document.getElementById('listViewBtn');
const resultsContainer = document.getElementById('resultsContainer');
const resultCount = document.getElementById('resultCount');
const noResults = document.getElementById('noResults');
const filterCheckboxes = document.querySelectorAll('.filter-checkbox');

// ========================================
// FUNÇÕES DE FILTRO E BUSCA
// ========================================

function filtrarMateriais() {
    let resultado = materiais.filter(material => {
        // Filtro de busca
        const buscaLower = appState.busca.toLowerCase();
        const matchBusca = material.titulo.toLowerCase().includes(buscaLower) ||
                          material.autor.toLowerCase().includes(buscaLower) ||
                          material.categoria.toLowerCase().includes(buscaLower);

        // Filtro de tipo
        const matchTipo = appState.filtrosTipo.length === 0 || 
                         appState.filtrosTipo.includes(material.tipo);

        // Filtro de categoria
        const matchCategoria = !appState.filtroCategoria || 
                              material.categoria === appState.filtroCategoria;

        // Filtro de disponibilidade
        let matchDisponibilidade = true;
        if (appState.filtroDisponibilidade === 'disponivel') {
            matchDisponibilidade = material.disponivel;
        } else if (appState.filtroDisponibilidade === 'indisponivel') {
            matchDisponibilidade = !material.disponivel;
        }

        return matchBusca && matchTipo && matchCategoria && matchDisponibilidade;
    });

    // Ordenar
    if (appState.ordenarPor === 'titulo') {
        resultado.sort((a, b) => a.titulo.localeCompare(b.titulo));
    } else if (appState.ordenarPor === 'autor') {
        resultado.sort((a, b) => a.autor.localeCompare(b.autor));
    } else if (appState.ordenarPor === 'ano') {
        resultado.sort((a, b) => b.ano - a.ano);
    }

    appState.materiaisfiltrados = resultado;
    renderizarMateriais();
    atualizarContagem();
}

// ========================================
// FUNÇÕES DE RENDERIZAÇÃO
// ========================================

function renderizarMateriais() {
    resultsContainer.innerHTML = '';

    if (appState.materiaisfiltrados.length === 0) {
        noResults.style.display = 'block';
        return;
    }

    noResults.style.display = 'none';

    appState.materiaisfiltrados.forEach(material => {
        const card = criarCardMaterial(material);
        resultsContainer.appendChild(card);
    });
}

function criarCardMaterial(material) {
    const card = document.createElement('div');
    card.className = 'material-card';

    const tipoClass = material.tipo === 'Livro Físico' ? 'livro-fisico' :
                     material.tipo === 'E-book' ? 'ebook' : 'tcc';

    const statusClass = material.disponivel ? 'disponivel' : 'indisponivel';
    const statusTexto = material.disponivel ? '✓ Disponível' : '✗ Indisponível';

    card.innerHTML = `
        <div class="material-cover">${material.capa}</div>
        <div class="material-content">
            <h3 class="material-title">${material.titulo}</h3>
            <p class="material-author">${material.autor}</p>
            <div class="material-meta">
                <span class="material-category">${material.categoria}</span>
                <span class="material-year">${material.ano}</span>
            </div>
            <div class="material-footer">
                <span class="material-type ${tipoClass}">${material.tipo}</span>
                <span class="material-availability ${statusClass}">${statusTexto}</span>
            </div>
            <button class="btn-details">Ver Detalhes</button>
        </div>
    `;

    card.querySelector('.btn-details').addEventListener('click', () => {
        alert(`Detalhes de "${material.titulo}" por ${material.autor}`);
    });

    return card;
}

function atualizarContagem() {
    resultCount.textContent = appState.materiaisfiltrados.length;
}

// ========================================
// FUNÇÕES DE VISUALIZAÇÃO
// ========================================

function alterarVisualizacao(tipo) {
    appState.visualizacao = tipo;

    if (tipo === 'grade') {
        resultsContainer.classList.remove('list-view');
        gridViewBtn.classList.add('active');
        listViewBtn.classList.remove('active');
    } else {
        resultsContainer.classList.add('list-view');
        listViewBtn.classList.add('active');
        gridViewBtn.classList.remove('active');
    }
}

// ========================================
// EVENT LISTENERS
// ========================================

// Busca em tempo real
searchInput.addEventListener('input', (e) => {
    appState.busca = e.target.value;
    filtrarMateriais();
});

// Filtro de categoria
categoryFilter.addEventListener('change', (e) => {
    appState.filtroCategoria = e.target.value;
    filtrarMateriais();
});

// Filtro de disponibilidade
availabilityFilter.addEventListener('change', (e) => {
    appState.filtroDisponibilidade = e.target.value;
    filtrarMateriais();
});

// Filtro de ordenação
sortFilter.addEventListener('change', (e) => {
    appState.ordenarPor = e.target.value;
    filtrarMateriais();
});

// Filtros de tipo (checkboxes)
filterCheckboxes.forEach(checkbox => {
    checkbox.addEventListener('change', () => {
        appState.filtrosTipo = Array.from(filterCheckboxes)
            .filter(cb => cb.checked)
            .map(cb => cb.value);
        filtrarMateriais();
    });
});

// Visualização em grade
gridViewBtn.addEventListener('click', () => {
    alterarVisualizacao('grade');
});

// Visualização em lista
listViewBtn.addEventListener('click', () => {
    alterarVisualizacao('lista');
});

// ========================================
// INICIALIZAÇÃO
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    renderizarMateriais();
    atualizarContagem();
});
