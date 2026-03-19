// script.js
(() => {
  'use strict';

  // =========================
  // Dados reduzidos
  // =========================
  const materiais = [
  { 
    id: 6,
    titulo: "Código Limpo",
    autor: "Robert C. Martin",
    categoria: "Computação",
    ano: 2009,
    tipo: "Livro Físico",
    disponivel: true,
    capa: "../00 - Imagens e arquivos/Capa - Clean Code.jpg",
    link: "../Detalhe-material/detalhe-material.html"
  },

  {
    id: 5,
    titulo: "Entendendo Algorítimos",
    autor: "Aditya Y. Bhargava",
    categoria: "Programação",
    ano: 2017,
    tipo: "E-book",
    disponivel: true,
    capa: "../00 - Imagens e arquivos/Capa - Entendendo Algoritimos.png",
    link:"../Detalhe-material/detalhe-material-digital.html"
  },

  {
    id: 8,
    titulo: "Sistema bibliotecário",
    autor: "Alunos Mod 3 info - 2025",
    categoria: "Informática",
    ano: 2025,
    tipo: "TCC",
    disponivel: true,
    capa: "../00 - Imagens e arquivos/Capa - TCC.png",
    link:"../Detalhe-material/detalhe-material-tcc.html"
  }
];

  // =========================
  // Estado da aplicação
  // =========================
  const state = {
    busca: '',
    filtrosTipo: new Set(),
    filtroCategoria: '',
    filtroDisponibilidade: '',
    ordenarPor: 'relevancia',
    visualizacao: 'grade',
    resultados: [...materiais]
  };

  // =========================
  // Elementos do DOM
  // =========================
  const DOM = {
    searchInput: document.getElementById('searchInput'),
    categoryFilter: document.getElementById('categoryFilter'),
    availabilityFilter: document.getElementById('availabilityFilter'),
    sortFilter: document.getElementById('sortFilter'),
    gridViewBtn: document.getElementById('gridViewBtn'),
    listViewBtn: document.getElementById('listViewBtn'),
    resultsContainer: document.getElementById('resultsContainer'),
    resultCount: document.getElementById('resultCount'),
    noResults: document.getElementById('noResults'),
    filterCheckboxes: document.querySelectorAll('.filter-checkbox')
  };

  // =========================
  // Helpers
  // =========================
  const debounce = (fn, ms = 200) => {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), ms);
    };
  };

  const escapeHtml = (str = '') => String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

  const tipoClass = (tipo) => {
    if (tipo === 'Livro Físico') return 'livro-fisico';
    if (tipo === 'E-book') return 'ebook';
    return 'tcc';
  };

  // =========================
  // Filtrar e ordenar
  // =========================
  function aplicarFiltros() {
    const q = state.busca.trim().toLowerCase();

    let lista = materiais.filter(m => {
      const termo = [m.titulo, m.autor, m.categoria].map(t => (t || '').toLowerCase()).join(' ');
      const matchBusca = q === '' || termo.includes(q);

      const matchTipo = state.filtrosTipo.size === 0 || state.filtrosTipo.has(m.tipo);
      const matchCategoria = state.filtroCategoria === '' || m.categoria === state.filtroCategoria;
      let matchDisp = true;
      if (state.filtroDisponibilidade === 'disponivel') matchDisp = m.disponivel === true;
      if (state.filtroDisponibilidade === 'indisponivel') matchDisp = m.disponivel === false;

      return matchBusca && matchTipo && matchCategoria && matchDisp;
    });

    ordenar(lista);
    state.resultados = lista;
    render();
  }

  function ordenar(lista) {
    switch (state.ordenarPor) {
      case 'titulo':
        lista.sort((a, b) => a.titulo.localeCompare(b.titulo));
        break;
      case 'autor':
        lista.sort((a, b) => a.autor.localeCompare(b.autor));
        break;
      case 'ano':
        lista.sort((a, b) => b.ano - a.ano);
        break;
      default:
        // relevância: mantém ordem original
        break;
    }
  }

  // =========================
  // Renderização
  // =========================
  function render() {
    const container = DOM.resultsContainer;
    container.innerHTML = '';

    if (!state.resultados.length) {
      DOM.noResults.style.display = 'block';
      DOM.resultCount.textContent = '0';
      return;
    } else {
      DOM.noResults.style.display = 'none';
    }

    DOM.resultCount.textContent = String(state.resultados.length);

    const frag = document.createDocumentFragment();
    state.resultados.forEach(m => frag.appendChild(createCard(m)));
    container.appendChild(frag);
    container.classList.toggle('list-view', state.visualizacao === 'lista');
  }

  function createCard(m) {
    const href = m.link ? m.link : `material-${m.id}.html`;
    const a = document.createElement('a');
    a.className = 'material-card';
    a.href = href;
    a.setAttribute('aria-label', `${m.titulo} — ${m.autor}`);
    a.style.textDecoration = 'none';
    a.style.color = 'inherit';
    a.dataset.id = String(m.id);

    a.innerHTML = `
      <div class="material-cover" aria-hidden="true"><img src="${m.capa}" alt="Capa de ${escapeHtml(m.titulo)}" class="capa-livro"></div>
      <div class="material-content">
        <h3 class="material-title">${escapeHtml(m.titulo)}</h3>
        <p class="material-author">${escapeHtml(m.autor)}</p>
        <div class="material-meta">
          <span class="material-category">${escapeHtml(m.categoria)}</span>
          <span class="material-year">${m.ano}</span>
        </div>
        <div class="material-footer">
          <span class="material-type ${tipoClass(m.tipo)}">${escapeHtml(m.tipo)}</span>
          <span class="material-availability ${m.disponivel ? 'disponivel' : 'indisponivel'}">
            ${m.disponivel ? '✓ Disponível' : '✗ Indisponível'}
          </span>
        </div>
        <div class="material-actions">
          <button class="btn-details" type="button" aria-label="Ver detalhes de ${escapeHtml(m.titulo)}">Ver detalhes</button>
        </div>
      </div>
    `;

    const btn = a.querySelector('.btn-details');
    if (btn) {
      btn.addEventListener('click', ev => {
        ev.preventDefault();
        window.location.href = href;
      });
    }

    a.style.cursor = 'pointer';
    return a;
  }

  // =========================
  // Eventos
  // =========================
  function bindEvents() {
    if (DOM.searchInput) DOM.searchInput.addEventListener('input', debounce((e) => {
      state.busca = e.target.value || '';
      aplicarFiltros();
    }, 180));

    if (DOM.categoryFilter) DOM.categoryFilter.addEventListener('change', e => {
      state.filtroCategoria = e.target.value || '';
      aplicarFiltros();
    });

    if (DOM.availabilityFilter) DOM.availabilityFilter.addEventListener('change', e => {
      state.filtroDisponibilidade = e.target.value || '';
      aplicarFiltros();
    });

    if (DOM.sortFilter) DOM.sortFilter.addEventListener('change', e => {
      state.ordenarPor = e.target.value || 'relevancia';
      aplicarFiltros();
    });

    if (DOM.gridViewBtn) DOM.gridViewBtn.addEventListener('click', () => {
      state.visualizacao = 'grade';
      updateViewButtons();
      render();
    });

    if (DOM.listViewBtn) DOM.listViewBtn.addEventListener('click', () => {
      state.visualizacao = 'lista';
      updateViewButtons();
      render();
    });

    if (DOM.filterCheckboxes && DOM.filterCheckboxes.length) {
      DOM.filterCheckboxes.forEach(cb => {
        cb.addEventListener('change', e => {
          const val = e.target.value;
          if (e.target.checked) state.filtrosTipo.add(val);
          else state.filtrosTipo.delete(val);
          aplicarFiltros();
        });
      });
    }
  }

  function updateViewButtons() {
    if (DOM.gridViewBtn) DOM.gridViewBtn.classList.toggle('active', state.visualizacao === 'grade');
    if (DOM.listViewBtn) DOM.listViewBtn.classList.toggle('active', state.visualizacao === 'lista');
  }

  // =========================
  // Inicialização
  // =========================
  function init() {
    bindEvents();
    aplicarFiltros();
    updateViewButtons();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
