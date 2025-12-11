// Configurações gerais
import { inicializarSistema } from './game.js';
import { inicializarUI, alternarModoClaroEscuro } from './ui.js';

// Estado global
export let mostrarNumeros = true;
export let modoEscuro = true;

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    inicializarUI();
    inicializarSistema();
    
    // Event listeners globais
    document.getElementById('btnToggleTheme').addEventListener('click', alternarModoClaroEscuro);
    document.getElementById('btnGerarTabuleiro').addEventListener('click', () => {
        if (window.gerarNovoTabuleiro) window.gerarNovoTabuleiro();
    });
    document.getElementById('btnTerminarJogada').addEventListener('click', () => {
        if (window.terminarJogada) window.terminarJogada();
    });
    
    // Tecla N para mostrar/esconder números
    document.addEventListener('keydown', (e) => {
        if (e.key === 'n' || e.key === 'N') {
            mostrarNumeros = !mostrarNumeros;
            if (window.loop) window.loop();
        }
    });
});

// Exportar funções para outros módulos
export { mostrarNumeros, modoEscuro };