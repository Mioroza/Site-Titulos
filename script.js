// DADOS COMPLETOS DOS TÍTULOS DO SÃO PAULO COM DESCRIÇÕES DETALHADAS
const titulosSaoPaulo = [
    // INTERNACIONAIS
    { 
        id: 1, 
        ano: 1992, 
        competicao: "mundial", 
        titulo: "Mundial Interclubes FIFA", 
        descricao: "São Paulo 2 x 1 Barcelona - Tóquio, Japão. Primeiro título mundial do clube, com gols de Raí e Müller contra o lendário Barcelona de Cruyff."
    },
    { 
        id: 2, 
        ano: 1993, 
        competicao: "mundial", 
        titulo: "Mundial Interclubes FIFA", 
        descricao: "São Paulo 3 x 2 Milan - Tóquio, Japão. Bicampeonato mundial em jogo emocionante contra o poderoso Milan de Baresi, Maldini e Van Basten."
    },
    { 
        id: 3, 
        ano: 2005, 
        competicao: "mundial", 
        titulo: "Mundial de Clubes FIFA", 
        descricao: "São Paulo 1 x 0 Liverpool - Yokohama, Japão. Terceiro título mundial com gol de Mineiro contra o Liverpool de Gerrard, conquistando o triplete histórico."
    },
    { 
        id: 4, 
        ano: 1992, 
        competicao: "libertadores", 
        titulo: "Copa Libertadores da América", 
        descricao: "São Paulo 1 x 0 Newell's Old Boys. Primeira Libertadores com gol de Raí, time histórico de Telê Santana com Zetti, Cafu e Müller."
    },
    { 
        id: 5, 
        ano: 1993, 
        competicao: "libertadores", 
        titulo: "Copa Libertadores da América", 
        descricao: "São Paulo 5 x 1 Universidad Católica. Bicampeonato da Libertadores de forma avassaladora, maior goleada em finais da competição."
    },
    { 
        id: 6, 
        ano: 2005, 
        competicao: "libertadores", 
        titulo: "Copa Libertadores da América", 
        descricao: "São Paulo 5 x 1 Atlético Paranaense. Terceira Libertadores com passeio no Morumbi, time de Rogério Ceni, Mineiro e Amoroso."
    },
    { 
        id: 7, 
        ano: 1993, 
        competicao: "supercopa", 
        titulo: "Supercopa Libertadores", 
        descricao: "São Paulo 4 x 0 Flamengo. Título da extinta Supercopa, maior goleada em finais de competições internacionais entre brasileiros."
    },
    { 
        id: 8, 
        ano: 1994, 
        competicao: "recopa", 
        titulo: "Recopa Sul-Americana", 
        descricao: "São Paulo 3 x 1 Botafogo. Primeira Recopa contra o Botafogo de Túlio e Donizete, consolidando a hegemonia internacional."
    },
    { 
        id: 9, 
        ano: 1994, 
        competicao: "conmebol", 
        titulo: "Copa Conmebol", 
        descricao: "São Paulo 6 x 1 Peñarol. Maior goleada em finais de competições da Conmebol, time comandado por Telê Santana em sua fase áurea."
    },
    { 
        id: 10, 
        ano: 1996, 
        competicao: "recopa", 
        titulo: "Recopa Sul-Americana", 
        descricao: "São Paulo 3 x 0 Independiente. Segunda Recopa conquistada com autoridade contra o tradicional clube argentino."
    },
    { 
        id: 11, 
        ano: 1998, 
        competicao: "supercopa-master", 
        titulo: "Supercopa Masters", 
        descricao: "São Paulo campeão invicto da Supercopa Masters, competição que reunia os campeões da Supercopa Libertadores."
    },
    { 
        id: 12, 
        ano: 1996, 
        competicao: "copa-master", 
        titulo: "Copa Master da Supercopa", 
        descricao: "São Paulo 3 x 0 Cruzeiro. Título da Copa Master contra o Cruzeiro, em final disputada no Mineirão."
    },

    // NACIONAIS
    { 
        id: 13, 
        ano: 1977, 
        competicao: "brasileirao", 
        titulo: "Campeonato Brasileiro", 
        descricao: "Primeiro título brasileiro do São Paulo. Time lendário com Sérgio, Chicão e Pires, maior invencibilidade do futebol brasileiro: 73 jogos."
    },
    { 
        id: 14, 
        ano: 1986, 
        competicao: "brasileirao", 
        titulo: "Campeonato Brasileiro", 
        descricao: "Segundo título nacional com time de Casagrande, Careca e Müller. Final contra o Guarani no Morumbi lotado."
    },
    { 
        id: 15, 
        ano: 1991, 
        competicao: "brasileirao", 
        titulo: "Campeonato Brasileiro", 
        descricao: "Terceiro título brasileiro do clube. Time de Telê Santana com Rai, Müller e Palhinha, vencendo o Bragantino na final."
    },
    { 
        id: 16, 
        ano: 2006, 
        competicao: "brasileirao", 
        titulo: "Campeonato Brasileiro", 
        descricao: "Tetra brasileiro começando o tricampeonato consecutivo. Time de Muricy Ramalho com Rogério Ceni, Lugano e Aloísio."
    },
    { 
        id: 17, 
        ano: 2007, 
        competicao: "brasileirao", 
        titulo: "Campeonato Brasileiro", 
        descricao: "Penta brasileiro em campanha avassaladora. Segundo ano do tricampeonato, time histórico com Borges, Dagoberto e Hernanes."
    },
    { 
        id: 18, 
        ano: 2008, 
        competicao: "brasileirao", 
        titulo: "Campeonato Brasileiro", 
        descricao: "Hexa brasileiro e tricampeonato consecutivo, feito raríssimo no futebol brasileiro. Domínio absoluto por três temporadas."
    },
    { 
        id: 19, 
        ano: 2023, 
        competicao: "copa-do-brasil", 
        titulo: "Copa do Brasil", 
        descricao: "Primeira Copa do Brasil do clube! Final contra o Flamengo, vitória por 1x0 com gol de Calleri, quebrando um jejum de 16 anos sem títulos nacionais."
    },
    { 
        id: 20, 
        ano: 2001, 
        competicao: "copa-master", 
        titulo: "Copa dos Campeões", 
        descricao: "São Paulo 2 x 1 Flamengo. Título da Copa dos Campeões, antecessora da Copa do Brasil, conquistada no Maracanã."
    },

    // ESTADUAIS
    { 
        id: 21, 
        ano: 1931, 
        competicao: "paulista", 
        titulo: "Campeonato Paulista", 
        descricao: "Primeiro título estadual do São Paulo. Fundado em 1930, o clube conquistou seu primeiro Paulistão no ano seguinte."
    },
    { 
        id: 22, 
        ano: 1943, 
        competicao: "paulista", 
        titulo: "Campeonato Paulista", 
        descricao: "Segundo título paulista. Time com Leônidas da Silva, o 'Diamante Negro', maior artilheiro do campeonato."
    },
    { 
        id: 23, 
        ano: 1945, 
        competicao: "paulista", 
        titulo: "Campeonato Paulista", 
        descricao: "Terceiro título estadual. Período de consolidação do clube como potência paulista."
    },
    { 
        id: 24, 
        ano: 1946, 
        competicao: "paulista", 
        titulo: "Campeonato Paulista", 
        descricao: "Bicampeonato paulista. Time forte que dominou o futebol paulista no pós-guerra."
    },
    { 
        id: 25, 
        ano: 1948, 
        competicao: "paulista", 
        titulo: "Campeonato Paulista", 
        descricao: "Quinto título paulista. Fase de hegemonia do São Paulo no estado."
    },
    { 
        id: 26, 
        ano: 1949, 
        competicao: "paulista", 
        titulo: "Campeonato Paulista", 
        descricao: "Sexto título estadual. Último do período de dominância nos anos 40."
    },
    { 
        id: 27, 
        ano: 1953, 
        competicao: "paulista", 
        titulo: "Campeonato Paulista", 
        descricao: "Sétimo título paulista. Retorno ao topo após alguns anos sem conquistas."
    },
    { 
        id: 28, 
        ano: 1957, 
        competicao: "paulista", 
        titulo: "Campeonato Paulista", 
        descricao: "Oitavo título estadual. Time com Canhoteiro, um dos maiores ídolos da história do clube."
    },
    { 
        id: 29, 
        ano: 1970, 
        competicao: "paulista", 
        titulo: "Campeonato Paulista", 
        descricao: "Nono título paulista. Time com Gérson, o 'Canhotinha de Ouro', em sua passagem pelo clube."
    },
    { 
        id: 30, 
        ano: 1971, 
        competicao: "paulista", 
        titulo: "Campeonato Paulista", 
        descricao: "Décimo título estadual. Bicampeonato paulista em grande fase do clube."
    },
    { 
        id: 31, 
        ano: 1975, 
        competicao: "paulista", 
        titulo: "Campeonato Paulista", 
        descricao: "11º título paulista. Time que preparou o terreno para a geração campeã brasileira de 1977."
    },
    { 
        id: 32, 
        ano: 1980, 
        competicao: "paulista", 
        titulo: "Campeonato Paulista", 
        descricao: "12º título estadual. Com Sócrates e Oscar, time que encantou o Morumbi."
    },
    { 
        id: 33, 
        ano: 1981, 
        competicao: "paulista", 
        titulo: "Campeonato Paulista", 
        descricao: "13º título paulista. Bicampeonato com time histórico que teve a dupla Sócrates e Oscar."
    },
    { 
        id: 34, 
        ano: 1985, 
        competicao: "paulista", 
        titulo: "Campeonato Paulista", 
        descricao: "14º título estadual. Preparação para o título brasileiro do ano seguinte."
    },
    { 
        id: 35, 
        ano: 1987, 
        competicao: "paulista", 
        titulo: "Campeonato Paulista", 
        descricao: "15º título paulista. Time que já anunciava a era Telê Santana com jovens promessas."
    },
    { 
        id: 36, 
        ano: 1989, 
        competicao: "paulista", 
        titulo: "Campeonato Paulista", 
        descricao: "16º título estadual. Último Paulistão antes da era de ouro dos anos 90."
    },
    { 
        id: 37, 
        ano: 1991, 
        competicao: "paulista", 
        titulo: "Campeonato Paulista", 
        descricao: "17º título paulista. Ano histórico com Brasileirão e Paulistão, time de Telê no auge."
    },
    { 
        id: 38, 
        ano: 1992, 
        competicao: "paulista", 
        titulo: "Campeonato Paulista", 
        descricao: "18º título estadual. Parte do ano perfeito com Paulistão, Libertadores e Mundial."
    },
    { 
        id: 39, 
        ano: 1998, 
        competicao: "paulista", 
        titulo: "Campeonato Paulista", 
        descricao: "19º título paulista. Time com França, Denílson e Rogério Ceni começando sua trajetória."
    },
    { 
        id: 40, 
        ano: 2000, 
        competicao: "paulista", 
        titulo: "Campeonato Paulista", 
        descricao: "20º título estadual. Virada do século com mais uma conquista paulista."
    },
    { 
        id: 41, 
        ano: 2005, 
        competicao: "paulista", 
        titulo: "Campeonato Paulista", 
        descricao: "21º título paulista - início do triplete histórico. Paulistão que abriu caminho para Libertadores e Mundial."
    },
    { 
        id: 42, 
        ano: 2021, 
        competicao: "paulista", 
        titulo: "Campeonato Paulista", 
        descricao: "22º título estadual. Após 16 anos, novo Paulistão com time de Crespo, quebrando o jejum."
    },
    { 
        id: 43, 
        ano: 1931, 
        competicao: "rio-sp", 
        titulo: "Torneio Rio-São Paulo", 
        descricao: "Primeiro título interestadual. Conquistado no mesmo ano do primeiro Paulistão, início glorioso."
    },
    { 
        id: 44, 
        ano: 1943, 
        competicao: "rio-sp", 
        titulo: "Torneio Rio-São Paulo", 
        descricao: "Segundo Rio-SP. Competição que reunia os maiores times do eixo Rio-São Paulo."
    },
    { 
        id: 45, 
        ano: 1957, 
        competicao: "rio-sp", 
        titulo: "Torneio Rio-São Paulo", 
        descricao: "Terceiro título interestadual. Time de Canhoteiro dominando também os rivais cariocas."
    },
    { 
        id: 46, 
        ano: 2001, 
        competicao: "supercopa-paulista", 
        titulo: "Supercampeonato Paulista", 
        descricao: "São Paulo 3 x 1 Corinthians. Primeira Supercopa Paulista, competição que reunia campeões paulistas."
    },
    { 
        id: 47, 
        ano: 2002, 
        competicao: "supercopa-paulista", 
        titulo: "Supercampeonato Paulista", 
        descricao: "São Paulo 2 x 1 Ituano. Bicampeonato da Supercopa Paulista, consolidando a hegemonia estadual."
    }
];

// CONFIGURAÇÃO DAS COMPETIÇÕES
const competicoes = {
    "mundial": { nome: "Mundial", categoria: "internacionais", cor: "--cor-mundial", icone: "fas fa-globe-americas" },
    "libertadores": { nome: "Libertadores", categoria: "internacionais", cor: "--cor-libertadores", icone: "fas fa-trophy" },
    "supercopa": { nome: "Supercopa", categoria: "internacionais", cor: "--cor-supercopa", icone: "fas fa-shield-alt" },
    "recopa": { nome: "Recopa", categoria: "internacionais", cor: "--cor-recopa", icone: "fas fa-redo-alt" },
    "conmebol": { nome: "Copa Conmebol", categoria: "internacionais", cor: "--cor-conmebol", icone: "fas fa-compass" },
    "supercopa-master": { nome: "Supercopa Masters", categoria: "internacionais", cor: "--cor-mundial", icone: "fas fa-crown" },
    "copa-master": { nome: "Copa Master", categoria: "internacionais", cor: "--cor-libertadores", icone: "fas fa-medal" },
    
    "brasileirao": { nome: "Brasileirão", categoria: "nacionais", cor: "--cor-brasileirao", icone: "fas fa-star" },
    "copa-do-brasil": { nome: "Copa do Brasil", categoria: "nacionais", cor: "--cor-copa-brasil", icone: "fas fa-trophy" },
    
    "paulista": { nome: "Paulistão", categoria: "estaduais", cor: "--cor-paulista", icone: "fas fa-home" },
    "rio-sp": { nome: "Rio-SP", categoria: "estaduais", cor: "--cor-riosp", icone: "fas fa-city" },
    "supercopa-paulista": { nome: "Supercopa Paulista", categoria: "estaduais", cor: "--cor-paulista", icone: "fas fa-shield" }
};

// IMAGENS DOS TÍTULOS (URLs de placeholder - substitua depois)
const imagensTitulos = {
    // Internacionais
    1: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=600&h=400&fit=crop&q=80",
    2: "https://images.unsplash.com/photo-1577223625818-75bc1f2ac0e5?w=600&h=400&fit=crop&q=80", 
    3: "https://images.unsplash.com/photo-1626248801379-51a0748a5f96?w=600&h=400&fit=crop&q=80",
    4: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&h=400&fit=crop&q=80",
    5: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=600&h=400&fit=crop&q=80",
    6: "https://images.unsplash.com/photo-1551958219-acbc608c6377?w=600&h=400&fit=crop&q=80",
    
    // Nacionais
    13: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=600&h=400&fit=crop&q=80",
    16: "https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?w=600&h=400&fit=crop&q=80",
    19: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600&h=400&fit=crop&q=80",
    
    // Estaduais
    21: "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=600&h=400&fit=crop&q=80",
    42: "https://images.unsplash.com/photo-1529900748604-07564a03e7a6?w=600&h=400&fit=crop&q=80"
};

// Imagem padrão para títulos sem imagem específica
const IMAGEM_PADRAO = "https://images.unsplash.com/photo-1551958219-acbc608c6377?w=600&h=400&fit=crop&q=80";

// ESTADO DOS FILTROS
let filtrosAtivos = {
    competicoes: [],
    decada: "todos"
};

// ATUALIZE A FUNÇÃO inicializarApp PARA INCLUIR O MODAL:
function inicializarApp() {
    // 1. RENDERIZAR TODOS OS TÍTULOS
    renderizarTitulos(titulosSaoPaulo);
    
    // 2. INICIALIZAR FILTROS
    inicializarFiltros();
    
    // 3. INICIALIZAR LEGENDA
    inicializarLegenda();
    
    // 4. ATUALIZAR CONTADORES
    atualizarContadores();
    
    // 5. CONFIGURAR ATALHOS
    configurarAtalhos();
    
    // 6. CONFIGURAR EVENTOS
    configurarEventos();
    
    // 7. CONFIGURAR COOKIES
    configurarCookies();
    
    // 8. CONFIGURAR MODO ESCURO (ATUALIZADA)
    configurarModoEscuro();
    
    // 9. CONFIGURAR MODAL DE DETALHES (NOVO)
    configurarModalDetalhes();
    
    // 10. CRIAR GRÁFICO
    setTimeout(() => {
        criarGraficoDecadas();
    }, 500);
}

// FUNÇÃO PRINCIPAL PARA RENDERIZAR TÍTULOS
function renderizarTitulos(titulos) {
    const container = document.getElementById('timeline');
    if (!container) return;
    
    container.innerHTML = '';
    
    titulos.forEach(titulo => {
        const competicao = competicoes[titulo.competicao];
        const cor = getComputedStyle(document.documentElement).getPropertyValue(competicao.cor).trim();
        
        const item = document.createElement('div');
        item.className = 'timeline-item';
        item.setAttribute('data-competicao', titulo.competicao);
        item.setAttribute('data-ano', titulo.ano);
        item.setAttribute('data-categoria', competicao.categoria);
        item.setAttribute('role', 'listitem');
        
        item.innerHTML = `
            <div class="item-badge" style="background-color: ${cor}">
                <i class="${competicao.icone}"></i>
            </div>
            <div class="item-content">
                <div class="item-header">
                    <h3 class="item-titulo">${titulo.titulo}</h3>
                    <span class="item-ano">${titulo.ano}</span>
                </div>
                <p class="item-descricao">${titulo.descricao}</p>
                <div class="item-footer">
                    <span class="item-competicao">${competicao.nome}</span>
                    <button class="btn-detalhes" data-id="${titulo.id}" aria-label="Ver detalhes do título">
                        <i class="fas fa-chevron-right"></i>
                    </button>
                </div>
            </div>
        `;
        
        container.appendChild(item);
    });
    
    // Atualizar contadores
    atualizarContadoresVisiveis(titulos.length);
}

// INICIALIZAR FILTROS - VERSÃO CORRIGIDA SEM DUPLICAÇÕES
function inicializarFiltros() {
    // Contar títulos por competição ANTES de criar os filtros
    const contagem = {};
    titulosSaoPaulo.forEach(titulo => {
        contagem[titulo.competicao] = (contagem[titulo.competicao] || 0) + 1;
    });
    
    // Criar filtros dinamicamente APENAS para competições que têm títulos
    const categorias = {
        internacionais: ['mundial', 'libertadores', 'supercopa', 'recopa', 'conmebol', 'supercopa-master', 'copa-master'],
        nacionais: ['brasileirao', 'copa-do-brasil'],
        estaduais: ['paulista', 'rio-sp', 'supercopa-paulista']
    };
    
    // Função auxiliar para criar item de filtro
    function criarItemFiltro(compId) {
        const count = contagem[compId] || 0;
        // SÓ cria se tiver títulos
        if (count === 0) return '';
        
        const competicao = competicoes[compId];
        const cor = getComputedStyle(document.documentElement).getPropertyValue(competicao.cor).trim();
        
        return `
            <li class="filtro-item">
                <label class="filtro-checkbox">
                    <input type="checkbox" value="${compId}" class="filtro-competicao-input">
                    <span class="checkmark" style="border-color: ${cor}">
                        <span class="checkmark-fill" style="background-color: ${cor}"></span>
                    </span>
                    <span class="filtro-text">
                        <i class="${competicao.icone}"></i>
                        ${competicao.nome}
                    </span>
                    <span class="filtro-count" data-competicao="${compId}">${count}</span>
                </label>
            </li>
        `;
    }
    
    // Limpar e preencher filtros internacionais
    const intContainer = document.getElementById('filtros-internacionais');
    if (intContainer) {
        intContainer.innerHTML = '';
        categorias.internacionais.forEach(compId => {
            const html = criarItemFiltro(compId);
            if (html) intContainer.innerHTML += html;
        });
    }
    
    // Limpar e preencher filtros nacionais
    const nacContainer = document.getElementById('filtros-nacionais');
    if (nacContainer) {
        nacContainer.innerHTML = '';
        categorias.nacionais.forEach(compId => {
            const html = criarItemFiltro(compId);
            if (html) nacContainer.innerHTML += html;
        });
    }
    
    // Limpar e preencher filtros estaduais
    const estContainer = document.getElementById('filtros-estaduais');
    if (estContainer) {
        estContainer.innerHTML = '';
        categorias.estaduais.forEach(compId => {
            const html = criarItemFiltro(compId);
            if (html) estContainer.innerHTML += html;
        });
    }
    
    // Reconfigurar eventos dos novos checkboxes
    setTimeout(() => {
        document.querySelectorAll('.filtro-competicao-input').forEach(checkbox => {
            checkbox.addEventListener('change', function() {
                atualizarFiltrosAtivos();
            });
        });
    }, 100);
}

// INICIALIZAR LEGENDA
function inicializarLegenda() {
    const container = document.getElementById('timeline-legend');
    if (!container) return;
    
    container.innerHTML = '';
    
    Object.keys(competicoes).forEach(compId => {
        const competicao = competicoes[compId];
        const cor = getComputedStyle(document.documentElement).getPropertyValue(competicao.cor).trim();
        
        const item = document.createElement('div');
        item.className = 'legend-item';
        item.innerHTML = `
            <span class="legend-color" style="background-color: ${cor}"></span>
            <span class="legend-text">${competicao.nome}</span>
        `;
        container.appendChild(item);
    });
}

// ATUALIZAR CONTADORES
function atualizarContadores() {
    // Atualizar contadores principais
    const internacionais = titulosSaoPaulo.filter(t => competicoes[t.competicao].categoria === 'internacionais').length;
    const nacionais = titulosSaoPaulo.filter(t => competicoes[t.competicao].categoria === 'nacionais').length;
    const estaduais = titulosSaoPaulo.filter(t => competicoes[t.competicao].categoria === 'estaduais').length;
    
    document.getElementById('titulos-internacionais').textContent = internacionais;
    document.getElementById('titulos-nacionais').textContent = nacionais;
    document.getElementById('titulos-estaduais').textContent = estaduais;
    document.getElementById('total-titulos').textContent = titulosSaoPaulo.length;
}

function atualizarContadoresVisiveis(quantidade) {
    const visiveisElement = document.getElementById('titulos-visiveis');
    if (visiveisElement) {
        visiveisElement.textContent = quantidade;
    }
    
    // Atualizar range de anos
    const anos = titulosSaoPaulo.map(t => t.ano);
    const minAno = Math.min(...anos);
    const maxAno = Math.max(...anos);
    const rangeElement = document.getElementById('ano-range');
    if (rangeElement) {
        rangeElement.textContent = `${minAno}-${maxAno}`;
    }
}

// CONFIGURAR ATALHOS
function configurarAtalhos() {
    // Atalhos de teclado
    document.addEventListener('keydown', function(e) {
        // F - Abrir filtros
        if (e.key === 'f' || e.key === 'F') {
            e.preventDefault();
            document.querySelector('.filtros-section').scrollIntoView({ behavior: 'smooth' });
        }
        
        // T - Voltar ao topo
        if (e.key === 't' || e.key === 'T') {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        
        // ESC - Limpar filtros
        if (e.key === 'Escape') {
            limparFiltros();
        }
    });
    
    // Atalhos do rodapé
    document.querySelectorAll('[data-filtro]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const competicao = this.getAttribute('data-filtro');
            aplicarFiltroCompeticao(competicao);
        });
    });
}

// CONFIGURAR EVENTOS
function configurarEventos() {
    // Eventos de filtros
    document.querySelectorAll('.filtro-competicao-input').forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            atualizarFiltrosAtivos();
        });
    });
    
    // Filtro por década
    document.getElementById('filtroAno').addEventListener('change', function() {
        filtrosAtivos.decada = this.value;
        aplicarFiltros();
    });
    
    // Limpar filtros
    document.getElementById('limpar-filtros').addEventListener('click', limparFiltros);
    
    // Botões de visualização
    document.querySelectorAll('.view-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const view = this.getAttribute('data-view');
            document.getElementById('timeline').className = `timeline ${view}-view`;
        });
    });
    
    // Ordenação
    document.getElementById('ordenar-por').addEventListener('change', function() {
        ordenarTitulos(this.value);
    });
}

// FUNÇÕES DE FILTRO
function atualizarFiltrosAtivos() {
    const checkboxes = document.querySelectorAll('.filtro-competicao-input:checked');
    filtrosAtivos.competicoes = Array.from(checkboxes).map(cb => cb.value);
    aplicarFiltros();
}

function aplicarFiltros() {
    let titulosFiltrados = titulosSaoPaulo;
    
    // Filtrar por competição
    if (filtrosAtivos.competicoes.length > 0) {
        titulosFiltrados = titulosFiltrados.filter(t => 
            filtrosAtivos.competicoes.includes(t.competicao)
        );
    }
    
    // Filtrar por década
    if (filtrosAtivos.decada !== 'todos') {
        const decadaInicio = parseInt(filtrosAtivos.decada);
        titulosFiltrados = titulosFiltrados.filter(t => 
            t.ano >= decadaInicio && t.ano < decadaInicio + 10
        );
    }
    
    // Renderizar títulos filtrados
    renderizarTitulos(titulosFiltrados);
    
    // Mostrar/ocultar mensagens
    const semTitulos = document.getElementById('sem-titulos');
    const semMaisTitulos = document.getElementById('sem-mais-titulos');
    
    if (titulosFiltrados.length === 0) {
        semTitulos.style.display = 'block';
        semMaisTitulos.style.display = 'none';
    } else if (titulosFiltrados.length === titulosSaoPaulo.length) {
        semTitulos.style.display = 'none';
        semMaisTitulos.style.display = 'block';
    } else {
        semTitulos.style.display = 'none';
        semMaisTitulos.style.display = 'none';
    }
    
    // Atualizar filtros ativos na UI
    atualizarUIAtivosFiltros();
}

function aplicarFiltroCompeticao(competicao) {
    // Marcar checkbox correspondente
    const checkbox = document.querySelector(`.filtro-competicao-input[value="${competicao}"]`);
    if (checkbox) {
        checkbox.checked = true;
        checkbox.dispatchEvent(new Event('change'));
    }
    
    // Scroll para filtros
    document.querySelector('.filtros-section').scrollIntoView({ behavior: 'smooth' });
}

function limparFiltros() {
    // Desmarcar todas as checkboxes
    document.querySelectorAll('.filtro-competicao-input').forEach(cb => {
        cb.checked = false;
    });
    
    // Resetar década
    document.getElementById('filtroAno').value = 'todos';
    
    // Resetar estado
    filtrosAtivos = {
        competicoes: [],
        decada: 'todos'
    };
    
    // Aplicar filtros (mostrar todos)
    aplicarFiltros();
}

function atualizarUIAtivosFiltros() {
    const container = document.getElementById('filtros-tags');
    const ativosContainer = document.getElementById('filtros-ativos');
    
    container.innerHTML = '';
    
    // Adicionar tags para competições
    filtrosAtivos.competicoes.forEach(compId => {
        const competicao = competicoes[compId];
        const tag = document.createElement('span');
        tag.className = 'filter-tag';
        tag.innerHTML = `
            ${competicao.nome}
            <button class="tag-remove" data-competicao="${compId}">&times;</button>
        `;
        container.appendChild(tag);
    });
    
    // Adicionar tag para década
    if (filtrosAtivos.decada !== 'todos') {
        const tag = document.createElement('span');
        tag.className = 'filter-tag';
        const decadaInicio = parseInt(filtrosAtivos.decada);
        tag.innerHTML = `
            ${decadaInicio}s
            <button class="tag-remove" data-decada="${filtrosAtivos.decada}">&times;</button>
        `;
        container.appendChild(tag);
    }
    
    // Mostrar/ocultar container
    if (filtrosAtivos.competicoes.length > 0 || filtrosAtivos.decada !== 'todos') {
        ativosContainer.style.display = 'block';
    } else {
        ativosContainer.style.display = 'none';
    }
    
    // Adicionar eventos de remoção
    document.querySelectorAll('.tag-remove').forEach(btn => {
        btn.addEventListener('click', function() {
            if (this.hasAttribute('data-competicao')) {
                const compId = this.getAttribute('data-competicao');
                const checkbox = document.querySelector(`.filtro-competicao-input[value="${compId}"]`);
                if (checkbox) {
                    checkbox.checked = false;
                }
            } else if (this.hasAttribute('data-decada')) {
                document.getElementById('filtroAno').value = 'todos';
                filtrosAtivos.decada = 'todos';
            }
            atualizarFiltrosAtivos();
        });
    });
}

// ORDENAÇÃO
function ordenarTitulos(ordem) {
    let titulosOrdenados = [...titulosSaoPaulo];
    
    switch(ordem) {
        case 'ano-desc':
            titulosOrdenados.sort((a, b) => b.ano - a.ano);
            break;
        case 'ano-asc':
            titulosOrdenados.sort((a, b) => a.ano - b.ano);
            break;
        case 'competicao':
            titulosOrdenados.sort((a, b) => 
                competicoes[a.competicao].nome.localeCompare(competicoes[b.competicao].nome)
            );
            break;
    }
    
    renderizarTitulos(titulosOrdenados);
}

// FUNÇÃO PARA COOKIES
function configurarCookies() {
    const banner = document.getElementById('cookies-banner');
    const aceitarBtn = document.getElementById('aceitar-cookies');
    const recusarBtn = document.getElementById('recusar-cookies');
    
    if (!banner || !aceitarBtn || !recusarBtn) return;
    
    const cookiesAceitos = localStorage.getItem('cookiesAceitos');
    
    if (!cookiesAceitos) {
        setTimeout(() => {
            banner.style.display = 'flex';
        }, 2000);
    }
    
    aceitarBtn.addEventListener('click', function() {
        localStorage.setItem('cookiesAceitos', 'true');
        banner.style.opacity = '0';
        setTimeout(() => {
            banner.style.display = 'none';
        }, 300);
    });
    
    recusarBtn.addEventListener('click', function() {
        localStorage.setItem('cookiesAceitos', 'false');
        banner.style.opacity = '0';
        setTimeout(() => {
            banner.style.display = 'none';
        }, 300);
    });
}

// FUNÇÃO PARA MODO ESCURO - VERSÃO CORRIGIDA
function configurarModoEscuro() {
    const botaoModo = document.getElementById('botao-modo');
    if (!botaoModo) return;
    
    const iconeModo = botaoModo.querySelector('.modo-icon i');
    const textoModo = botaoModo.querySelector('.modo-text');
    
    // Verificar se já tem preferência salva
    const modoSalvo = localStorage.getItem('modoEscuro');
    
    // Verificar preferência do sistema
    const prefereEscuro = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    // Aplicar modo inicial
    if (modoSalvo === 'true' || (!modoSalvo && prefereEscuro)) {
        document.body.classList.add('escuro');
        if (iconeModo) iconeModo.className = 'fas fa-sun';
        if (textoModo) textoModo.textContent = 'Modo Claro';
        localStorage.setItem('modoEscuro', 'true');
    } else {
        document.body.classList.remove('escuro');
        if (iconeModo) iconeModo.className = 'fas fa-moon';
        if (textoModo) textoModo.textContent = 'Modo Escuro';
        localStorage.setItem('modoEscuro', 'false');
    }
    
    // Alternar modo ao clicar
    botaoModo.addEventListener('click', function() {
        const estaEscuro = document.body.classList.toggle('escuro');
        
        if (iconeModo) {
            iconeModo.className = estaEscuro ? 'fas fa-sun' : 'fas fa-moon';
        }
        if (textoModo) {
            textoModo.textContent = estaEscuro ? 'Modo Claro' : 'Modo Escuro';
        }
        
        localStorage.setItem('modoEscuro', estaEscuro);
        
        // Atualizar gráfico se existir
        if (window.decadaChart) {
            setTimeout(() => {
                window.decadaChart.update();
            }, 100);
        }
    });
}

// FUNÇÃO PARA GRÁFICO
function criarGraficoDecadas() {
    const canvas = document.getElementById('decada-chart');
    if (!canvas) return;
    
    const decadas = {};
    titulosSaoPaulo.forEach(titulo => {
        const decada = Math.floor(titulo.ano / 10) * 10;
        decadas[decada] = (decadas[decada] || 0) + 1;
    });
    
    const decadasOrdenadas = Object.keys(decadas)
        .map(d => parseInt(d))
        .sort((a, b) => a - b);
    
    const labels = decadasOrdenadas.map(d => `${d}s`);
    const data = decadasOrdenadas.map(d => decadas[d]);
    
    const ctx = canvas.getContext('2d');
    
    if (window.decadaChart instanceof Chart) {
        window.decadaChart.destroy();
    }
    
    window.decadaChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Títulos por Década',
                data: data,
                backgroundColor: 'rgba(200, 16, 46, 0.8)',
                borderColor: 'rgba(200, 16, 46, 1)',
                borderWidth: 2,
                borderRadius: 6,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                y: { beginAtZero: true, ticks: { stepSize: 1 } },
                x: { grid: { display: false } }
            }
        }
    });
}

// INICIALIZAR APLICAÇÃO
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inicializarApp);
} else {
    inicializarApp();
}

// FUNÇÃO PARA DETALHES DO TÍTULO (MODAL)
function configurarModalDetalhes() {
    const modal = document.getElementById('modal');
    const fecharModal = document.getElementById('fechar-modal');
    const fecharModalBtn = document.getElementById('fechar-modal-btn');
    const overlay = modal?.querySelector('.modal-overlay');
    
    if (!modal) return;
    
    // Fechar modal com ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
            fecharModalFunc();
        }
    });
    
    // Fechar ao clicar fora
    if (overlay) {
        overlay.addEventListener('click', fecharModalFunc);
    }
    
    if (fecharModal) {
        fecharModal.addEventListener('click', fecharModalFunc);
    }
    
    if (fecharModalBtn) {
        fecharModalBtn.addEventListener('click', fecharModalFunc);
    }
    
    function fecharModalFunc() {
        modal.classList.add('hidden');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = 'auto';
    }
    
    function abrirModalFunc() {
        modal.classList.remove('hidden');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        modal.focus();
    }
    
    // Adicionar eventos aos botões de detalhes
    document.addEventListener('click', function(e) {
        if (e.target.closest('.btn-detalhes')) {
            const botao = e.target.closest('.btn-detalhes');
            const id = parseInt(botao.getAttribute('data-id'));
            const titulo = titulosSaoPaulo.find(t => t.id === id);
            
            if (titulo) {
                mostrarDetalhesTitulo(titulo);
                abrirModalFunc();
            }
        }
    });
    
    // Botão compartilhar no modal
    const btnShareModal = document.querySelector('.btn-share-modal');
    if (btnShareModal) {
        btnShareModal.addEventListener('click', function() {
            const titulo = document.getElementById('modal-titulo').textContent;
            const ano = titulo.match(/\d{4}/)?.[0] || '';
            const texto = `🏆 São Paulo FC - ${titulo} (${ano})\n\nConfira todas as conquistas do maior campeão do Brasil!`;
            
            if (navigator.share) {
                navigator.share({
                    title: 'São Paulo FC - Títulos',
                    text: texto,
                    url: window.location.href
                });
            } else {
                // Fallback para copiar
                navigator.clipboard.writeText(texto + '\n' + window.location.href)
                    .then(() => {
                        const originalText = btnShareModal.innerHTML;
                        btnShareModal.innerHTML = '<i class="fas fa-check"></i> Copiado!';
                        setTimeout(() => {
                            btnShareModal.innerHTML = originalText;
                        }, 2000);
                    });
            }
        });
    }
}

function mostrarDetalhesTitulo(titulo) {
    const competicao = competicoes[titulo.competicao];
    const cor = getComputedStyle(document.documentElement).getPropertyValue(competicao.cor).trim();
    
    // Configurar badge
    const modalBadge = document.getElementById('modal-badge');
    if (modalBadge) {
        modalBadge.innerHTML = `<i class="${competicao.icone}"></i>`;
        modalBadge.style.backgroundColor = cor;
    }
    
    // Configurar título
    const modalTitulo = document.getElementById('modal-titulo');
    if (modalTitulo) {
        modalTitulo.textContent = titulo.titulo;
    }
    
    // Configurar subtítulo
    const modalSubtitulo = document.getElementById('modal-subtitulo');
    if (modalSubtitulo) {
        modalSubtitulo.innerHTML = `
            <span class="modal-ano">${titulo.ano}</span>
            <span class="modal-competicao">${competicao.nome}</span>
        `;
    }
    
    // Configurar descrição
    const modalDescricao = document.getElementById('modal-descricao');
    if (modalDescricao) {
        modalDescricao.innerHTML = `
            <div class="modal-descricao-content">
                <p>${titulo.descricao}</p>
                <div class="modal-stats">
                    <div class="modal-stat">
                        <i class="fas fa-calendar"></i>
                        <span>Ano: <strong>${titulo.ano}</strong></span>
                    </div>
                    <div class="modal-stat">
                        <i class="fas fa-trophy"></i>
                        <span>Competição: <strong>${competicao.nome}</strong></span>
                    </div>
                    <div class="modal-stat">
                        <i class="fas fa-layer-group"></i>
                        <span>Categoria: <strong>${competicao.categoria === 'internacionais' ? 'Internacional' : 
                                                   competicao.categoria === 'nacionais' ? 'Nacional' : 'Estadual'}</strong></span>
                    </div>
                </div>
                <div class="modal-curiosidade">
                    <h4><i class="fas fa-lightbulb"></i> Curiosidade</h4>
                    <p>${gerarCuriosidadeTitulo(titulo)}</p>
                </div>
            </div>
        `;
    }
}

function gerarCuriosidadeTitulo(titulo) {
    const curiosidades = [
        `Este foi o ${titulo.id}º título oficial na história do São Paulo FC.`,
        `O São Paulo conquistou ${titulosSaoPaulo.filter(t => t.competicao === titulo.competicao).length} títulos de ${competicoes[titulo.competicao].nome}.`,
        `Na década de ${Math.floor(titulo.ano/10)*10}, o São Paulo conquistou ${titulosSaoPaulo.filter(t => Math.floor(t.ano/10)*10 === Math.floor(titulo.ano/10)*10).length} títulos.`,
        `Este título faz parte dos ${titulosSaoPaulo.filter(t => competicoes[t.competicao].categoria === competicoes[titulo.competicao].categoria).length} títulos ${competicoes[titulo.competicao].categoria} do clube.`,
        `Ano memorável para a história tricolor!`
    ];
    
    return curiosidades[Math.floor(Math.random() * curiosidades.length)];
}