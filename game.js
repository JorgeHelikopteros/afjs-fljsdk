// Configurações do jogo
export const cores = {
    "#d2a100": 30,  // SOLO
    "#7fbf3f": 30,  // GRAMADO
    "#40c0f0": 9,   // AGUA
    "#a80808": 2,   // CUPINZEIRO
    "#6a3c0c": 18,  // ARVORE
    "#005508": 2    // MOITA
};

export const especiesFormigas = {
    paraponera_clavata: { 
        nome: "Paraponera clavata", 
        nomeComum: "Tocandira",
        atk: 8, 
        def: 0, 
        polimorfismo: false, 
        custo: 15,
        custoFormiga: 15,
        habitoAlimentar: "Carnívora",
        habitoNidificacao: "Arborícola",
        tipo: "carnivora",
        grupo: "Armadilha"
    },
    eciton_burchellii: { 
        nome: "Eciton burchellii", 
        nomeComum: "Formiga-Correição",
        atk: 5, 
        def: 2, 
        polimorfismo: true, 
        custo: 20,
        custoFormiga: 20,
        habitoAlimentar: "Carnívora",
        habitoNidificacao: "Solo",
        tipo: "carnivora",
        grupo: "Cabeçuda"
    },
    odontomachus_haematodus: { 
        nome: "Odontomachus haematodus", 
        nomeComum: "Formiga Armadilha",
        atk: 5, 
        def: 3, 
        polimorfismo: false, 
        custo: 20,
        custoFormiga: 20,
        habitoAlimentar: "Carnívora",
        habitoNidificacao: "Solo",
        tipo: "carnivora",
        grupo: "Armadilha"
    },
    solenopsis_invicta: { 
        nome: "Solenopsis invicta", 
        nomeComum: "Lava-pés",
        atk: 4, 
        def: 3, 
        polimorfismo: true, 
        custo: 20,
        custoFormiga: 20,
        habitoAlimentar: "Onívora",
        habitoNidificacao: "Solo",
        tipo: "onivora",
        grupo: "Lava-Pés"
    },
    camponotus_chartifex: { 
        nome: "Camponotus chartifex", 
        nomeComum: "Formiga Tecelã",
        atk: 4, 
        def: 3, 
        polimorfismo: true, 
        custo: 20,
        custoFormiga: 20,
        habitoAlimentar: "Herbívora",
        habitoNidificacao: "Arborícola",
        tipo: "herbivora",
        grupo: "Açucareira"
    },
    pheidole_curupira: { 
        nome: "Pheidole curupira", 
        nomeComum: "Formiga Cabeçuda",
        atk: 4, 
        def: 3, 
        polimorfismo: true, 
        custo: 20,
        custoFormiga: 20,
        habitoAlimentar: "Carnívora",
        habitoNidificacao: "Solo",
        tipo: "carnivora",
        grupo: "Cabeçuda"
    },
    linepithema_humile: { 
        nome: "Linepithema humile", 
        nomeComum: "Formiga Açucareira",
        atk: 3, 
        def: 5, 
        polimorfismo: false, 
        custo: 20,
        custoFormiga: 20,
        habitoAlimentar: "Herbívora",
        habitoNidificacao: "Solo",
        tipo: "herbivora",
        grupo: "Açucareira"
    },
    atta_cephalotes: { 
        nome: "Atta cephalotes", 
        nomeComum: "Saúva",
        atk: 2, 
        def: 5, 
        polimorfismo: true, 
        custo: 20,
        custoFormiga: 20,
        habitoAlimentar: "Herbívora",
        habitoNidificacao: "Solo",
        tipo: "herbivora",
        grupo: "Saúva"
    },
    cephalotes_atratus: { 
        nome: "Cephalotes atratus", 
        nomeComum: "Formiga Tartaruga",
        atk: 1, 
        def: 7, 
        polimorfismo: true, 
        custo: 25,
        custoFormiga: 25,
        habitoAlimentar: "Herbívora",
        habitoNidificacao: "Arborícola",
        tipo: "herbivora",
        grupo: "Tartaruga"
    }
};

// Exportar para uso global (para compatibilidade)
window.especiesFormigas = especiesFormigas;

// Inicialização do sistema
export function inicializarSistema() {
    console.log("Sistema de jogo inicializado");
    // Resto da inicialização será carregada do arquivo original
}