export function iniciarCombate(atacante, defensor, tipoAlvo) {
    console.log("Combate iniciado:", atacante, defensor, tipoAlvo);
    // Implementação do sistema de combate
}

export function rolarDado(min = 1, max = 6) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function calcularResultadoCombate(atacante, defensor, rolagemAtk, rolagemDef) {
    const totalAtk = atacante.atk + rolagemAtk;
    const totalDef = defensor.def + rolagemDef;
    
    return {
        totalAtk,
        totalDef,
        vitoriaAtacante: totalAtk > totalDef
    };
}