import { especiesFormigas } from './game.js';
import { mostrarNumeros, modoEscuro } from './main.js';

// Estado da UI
let jogadores = {};

// Funções da UI
export function inicializarUI() {
    criarSeletoresFormigas();
    atualizarBotaoTema();
}

export function alternarModoClaroEscuro() {
    const body = document.body;
    const btn = document.getElementById('btnToggleTheme');
    
    if (body.classList.contains('dark-mode')) {
        body.classList.remove('dark-mode');
        body.classList.add('light-mode');
        btn.textContent = '☀️ Modo Claro';
        modoEscuro = false;
    } else {
        body.classList.remove('light-mode');
        body.classList.add('dark-mode');
        btn.textContent = '🌙 Modo Escuro';
        modoEscuro = true;
    }
}

function atualizarBotaoTema() {
    const body = document.body;
    const btn = document.getElementById('btnToggleTheme');
    
    if (body.classList.contains('dark-mode')) {
        btn.textContent = '🌙 Modo Escuro';
        modoEscuro = true;
    } else {
        btn.textContent = '☀️ Modo Claro';
        modoEscuro = false;
    }
}

export function criarSeletoresFormigas() {
    const container = document.getElementById('seletoresFormigasJogadores');
    if (!container) return;
    
    // Agrupar formigas por hábito alimentar
    const formigasPorHabito = {
        "Carnívora": [],
        "Herbívora": [],
        "Onívora": []
    };
    
    for (const [id, formiga] of Object.entries(especiesFormigas)) {
        formigasPorHabito[formiga.habitoAlimentar].push({
            id,
            ...formiga
        });
    }
    
    // Ordenar dentro de cada hábito por nidificação
    for (const habito in formigasPorHabito) {
        formigasPorHabito[habito].sort((a, b) => {
            if (a.habitoNidificacao === b.habitoNidificacao) {
                return a.nomeComum.localeCompare(b.nomeComum);
            }
            return a.habitoNidificacao.localeCompare(b.habitoNidificacao);
        });
    }
    
    for (let i = 1; i <= 4; i++) {
        const seletorDiv = document.createElement('div');
        seletorDiv.className = 'seletor-formiga-jogador';
        seletorDiv.id = `seletorFormigaJogador${i}`;
        
        let optionsHTML = '<option value="">-- Escolha uma espécie --</option>';
        
        // Adicionar formigas por hábito alimentar
        for (const [habito, formigas] of Object.entries(formigasPorHabito)) {
            if (formigas.length > 0) {
                optionsHTML += `<optgroup label="${habito}">`;
                
                for (const formiga of formigas) {
                    const displayName = `${formiga.nomeComum} (${formiga.habitoNidificacao})`;
                    optionsHTML += `<option value="${formiga.id}">${displayName}</option>`;
                }
                
                optionsHTML += '</optgroup>';
            }
        }
        
        seletorDiv.innerHTML = `
            <h4>
                <span class="jogador-cor-mini" style="background-color: #FF0000"></span>
                Jogador ${i}
            </h4>
            <select id="selectFormigaJogador${i}">
                ${optionsHTML}
            </select>
            <div class="info-formiga" id="infoFormigaJogador${i}" style="display: none;">
                <div><strong>Nome Científico:</strong> <span id="nomeCientificoJogador${i}">-</span></div>
                <div><strong>Alimentação:</strong> <span id="habitoAlimentarJogador${i}">-</span></div>
                <div><strong>Nidificação:</strong> <span id="habitoNidificacaoJogador${i}">-</span></div>
                <div><strong>ATK:</strong> <span id="atkBaseJogador${i}">0</span></div>
                <div><strong>DEF:</strong> <span id="defBaseJogador${i}">0</span></div>
                <div><strong>Custo:</strong> <span id="custoFormigaJogador${i}">0</span></div>
            </div>
        `;
        
        container.appendChild(seletorDiv);
        
        // Adicionar event listener
        document.getElementById(`selectFormigaJogador${i}`).addEventListener('change', (e) => {
            atualizarFormigaJogador(i, e.target.value);
        });
    }
}

function atualizarFormigaJogador(idJogador, especieId) {
    const infoDiv = document.getElementById(`infoFormigaJogador${idJogador}`);
    
    if (especieId && especiesFormigas[especieId]) {
        const formiga = especiesFormigas[especieId];
        
        document.getElementById(`nomeCientificoJogador${idJogador}`).textContent = formiga.nome;
        document.getElementById(`habitoAlimentarJogador${idJogador}`).textContent = formiga.habitoAlimentar;
        document.getElementById(`habitoNidificacaoJogador${idJogador}`).textContent = formiga.habitoNidificacao;
        document.getElementById(`atkBaseJogador${idJogador}`).textContent = formiga.atk;
        document.getElementById(`defBaseJogador${idJogador}`).textContent = formiga.def;
        document.getElementById(`custoFormigaJogador${idJogador}`).textContent = formiga.custoFormiga;
        
        infoDiv.style.display = 'grid';
    } else {
        infoDiv.style.display = 'none';
    }
}

// Exportar funções para o escopo global
window.criarSeletoresFormigas = criarSeletoresFormigas;
window.atualizarFormigaJogador = atualizarFormigaJogador;