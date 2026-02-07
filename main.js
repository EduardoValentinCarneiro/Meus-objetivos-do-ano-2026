const botoes = document.querySelectorAll(".botao");
const abas = document.querySelectorAll(".aba-conteudo");
const contadores = document.querySelectorAll(".contador");
const somClique = document.getElementById("somClique");

// DATAS ENTRE ~37 E 44 DIAS A PARTIR DE HOJE
const hoje = new Date();

const objetivos = [
    new Date(hoje.getTime() + 37 * 24 * 60 * 60 * 1000),
    new Date(hoje.getTime() + 39 * 24 * 60 * 60 * 1000),
    new Date(hoje.getTime() + 42 * 24 * 60 * 60 * 1000),
    new Date(hoje.getTime() + 44 * 24 * 60 * 60 * 1000)
];

// Alternar abas e botões + SOM
for (let i = 0; i < botoes.length; i++) {
    botoes[i].onclick = function () {

        somClique.currentTime = 0;
        somClique.play();

        for (let j = 0; j < botoes.length; j++) {
            botoes[j].classList.remove("ativo");
            abas[j].classList.remove("ativo");
        }

        botoes[i].classList.add("ativo");
        abas[i].classList.add("ativo");
    }
}

// Função que calcula o tempo restante
function calculaTempo(tempoObjetivo) {
    let tempoAtual = new Date();
    let tempoFinal = tempoObjetivo - tempoAtual;

    let segundos = Math.floor(tempoFinal / 1000);
    let minutos = Math.floor(segundos / 60);
    let horas = Math.floor(minutos / 60);
    let dias = Math.floor(horas / 24);

    segundos %= 60;
    minutos %= 60;
    horas %= 24;

    return `${dias} dias ${horas} horas ${minutos} minutos ${segundos} segundos`;
}

// Atualizar contadores
function atualizarContadores() {
    for (let i = 0; i < contadores.length; i++) {
        contadores[i].textContent = calculaTempo(objetivos[i]);
    }
}

setInterval(atualizarContadores, 1000);
atualizarContadores();
