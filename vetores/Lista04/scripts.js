
// ==========================================
// QUESTÃO 01 - CADASTRO DE CIDADES
// ==========================================

// Vetor das cidades
let cidades = [];


// A) E B) CADASTRAR AS 10 CIDADES

function cadastrarCidades() {

    cidades = [];

    for (let i = 1; i <= 10; i++) {

        let nome = document.getElementById("cidade" + i).value;

        if (nome === "") {
            alert("Preencha todas as cidades!");
            cidades = [];
            return;
        }

        cidades.push(nome);

    }

    exibirCidades();
    primeiraUltima();
    verificarRepetidas();

}


// C) EXIBIR TODAS AS CIDADES

function exibirCidades() {

    let resultado = "";

    for (let i = 0; i < cidades.length; i++) {

        resultado += cidades[i] + "\n";

    }

    document.getElementById("resultadoCidades").textContent = resultado;

}


// D) PRIMEIRA E ÚLTIMA CIDADE

function primeiraUltima() {

    document.getElementById("resultadoExtremos").textContent =
        "Primeira: " + cidades[0] +
        "\nÚltima: " + cidades[9];

}


// E) VERIFICAR CIDADES REPETIDAS

function verificarRepetidas() {

    let resultado = "";

    for (let i = 0; i < cidades.length; i++) {

        let contador = 0;

        for (let j = 0; j < cidades.length; j++) {

            if (cidades[i] === cidades[j]) {
                contador++;
            }

        }

        if (contador > 1 && resultado.indexOf(cidades[i]) === -1) {

            resultado += cidades[i] + " aparece " + contador + " vezes.\n";

        }

    }

    if (resultado === "") {
        resultado = "Não existem cidades repetidas.";
    }

    document.getElementById("resultadoRepetidas").textContent = resultado;

}


// F) SUBSTITUIR UMA CIDADE

function trocarCidade() {

    let NomeOriginal = document.getElementById("NomeOriginal").value;

    let NovoNome = document.getElementById("NovoNome").value;

    let encontrou = false;

    for (let i = 0; i < cidades.length; i++) {

        if (cidades[i] === NomeOriginal) {

            cidades[i] = NovoNome;

            encontrou = true;

        }

    }

    if (encontrou) {

        document.getElementById("resultadoTroca").textContent =
            "Cidade substituída com sucesso!";

        exibirCidades();
        primeiraUltima();
        verificarRepetidas();

    } else {

        document.getElementById("resultadoTroca").textContent =
            "Cidade não encontrada.";

    }

}


// ==========================================
// QUESTÃO 02 - LISTA DE PASSAGEIROS
// ==========================================

let passageiros = [];


// A) E B) CADASTRAR OS 10 PASSAGEIROS

function cadastrarPassageiros() {

    passageiros = [];

    for (let i = 1; i <= 10; i++) {

        let nome = document.getElementById("passageiro" + i).value;

        if (nome === "") {
            alert("Preencha todos os passageiros!");
            passageiros = [];
            return;
        }

        passageiros.push(nome);

    }

    alert("Passageiros cadastrados!");

}


// C) PESQUISAR PASSAGEIRO

function pesquisarPassageiro() {

    let nome = document.getElementById("nomePassageiro").value;

    let resultado = "Passageiro não encontrado.";

    for (let i = 0; i < passageiros.length; i++) {

        if (passageiros[i] === nome) {

            resultado = "Passageiro encontrado na posição " + (i + 1);

        }

    }

    document.getElementById("resultadoPassageiro").textContent = resultado;

}


// D) PESQUISAR PELA PRIMEIRA LETRA

function buscarPorLetra() {

    let letra = document.getElementById("letraPassageiro").value.toLowerCase();

    let resultado = "";

    for (let i = 0; i < passageiros.length; i++) {

        if (passageiros[i][0].toLowerCase() === letra) {

            resultado += passageiros[i] + "\n";

        }

    }

    if (resultado === "") {
        resultado = "Nenhum passageiro encontrado.";
    }

    document.getElementById("resultadoLetra").textContent = resultado;

}


// E) IDENTIFICAR O MAIOR NOME

function maiorNome() {

    let maior = passageiros[0];

    for (let i = 0; i < passageiros.length; i++) {

        if (passageiros[i].length > maior.length) {

            maior = passageiros[i];

        }

    }

    document.getElementById("resultadoMaiorNome").textContent = maior;

}


// F) CONTAR NOMES INICIADOS POR VOGAIS

function contarVogais() {

    let contador = 0;

    for (let i = 0; i < passageiros.length; i++) {

        let primeiraLetra = passageiros[i][0].toLowerCase();

        if ("aeiou".indexOf(primeiraLetra) !== -1) {

            contador++;

        }

    }

    document.getElementById("resultadoVogais").textContent =
        "Quantidade de passageiros iniciados por vogal: " + contador;

}


// ==========================================
// QUESTÃO 03 - CARDÁPIO DE RESTAURANTE
// ==========================================

let pratos = [];


// A) E B) CADASTRAR OS 8 PRATOS

function cadastrarPratos() {

    pratos = [];

    for (let i = 1; i <= 8; i++) {

        let nome = document.getElementById("prato" + i).value;

        if (nome === "") {
            alert("Preencha todos os pratos!");
            pratos = [];
            return;
        }

        pratos.push(nome);

    }

    exibirPratos();

}


// C) EXIBIR TODOS OS PRATOS

function exibirPratos() {

    let resultado = "";

    for (let i = 0; i < pratos.length; i++) {

        resultado += pratos[i] + "\n";

    }

    document.getElementById("resultadoPratos").textContent = resultado;

}


// D) PESQUISAR UM PRATO

function pesquisarPrato() {

    let nome = document.getElementById("nomePrato").value;

    let encontrou = false;

    for (let i = 0; i < pratos.length; i++) {

        if (pratos[i] === nome) {

            encontrou = true;

        }

    }

    if (encontrou) {

        document.getElementById("resultadoPesquisaPrato").textContent =
            "Prato encontrado!";

    } else {

        document.getElementById("resultadoPesquisaPrato").textContent =
            "Prato não encontrado.";

    }

}


// E) SUBSTITUIR UM PRATO

function trocarPrato() {

    let original = document.getElementById("pratoOriginal").value;

    let novo = document.getElementById("pratoNovo").value;

    let encontrou = false;

    for (let i = 0; i < pratos.length; i++) {

        if (pratos[i] === original) {

            pratos[i] = novo;

            encontrou = true;

        }

    }

    if (encontrou) {

        document.getElementById("resultadoTrocaPrato").textContent =
            "Prato substituído com sucesso!";

        exibirPratos();

    } else {

        document.getElementById("resultadoTrocaPrato").textContent =
            "Prato não encontrado.";

    }

}


// F) EXIBIR PRATOS EM ORDEM INVERSA

function exibirPratosInverso() {

    let resultado = "";

    for (let i = pratos.length - 1; i >= 0; i--) {

        resultado += pratos[i] + "\n";

    }

    document.getElementById("resultadoInversoPratos").textContent = resultado;

}


// ==========================================
// QUESTÃO 04 - PLAYLIST DE MÚSICAS
// ==========================================

let musicas = [];


// A) E B) CADASTRAR AS 10 MÚSICAS

function cadastrarMusicas() {

    musicas = [];

    for (let i = 1; i <= 10; i++) {

        let nome = document.getElementById("musica" + i).value;

        if (nome === "") {
            alert("Preencha todas as músicas!");
            musicas = [];
            return;
        }

        musicas.push(nome);

    }

    alert("Músicas cadastradas!");

}


// C) EXIBIR TODAS AS MÚSICAS

function exibirMusicas() {

    let resultado = "";

    for (let i = 0; i < musicas.length; i++) {

        resultado += musicas[i] + "\n";

    }

    document.getElementById("resultadoMusicas").textContent = resultado;

}


// D) EXIBIR MÚSICAS EM ORDEM INVERSA

function exibirMusicasInverso() {

    let resultado = "";

    for (let i = musicas.length - 1; i >= 0; i--) {

        resultado += musicas[i] + "\n";

    }

    document.getElementById("resultadoMusicasInverso").textContent = resultado;

}


// E) PESQUISAR UMA MÚSICA

function pesquisarMusica() {

    let nome = document.getElementById("nomeMusica").value;

    let resultado = "Música não encontrada.";

    for (let i = 0; i < musicas.length; i++) {

        if (musicas[i] === nome) {

            resultado = "Música encontrada na posição " + (i + 1);

        }

    }

    document.getElementById("resultadoPesquisaMusica").textContent = resultado;

}


// F) EXIBIR O TOP 3

function topTres() {

    let resultado = "";

    for (let i = 0; i < 3; i++) {

        resultado += (i + 1) + "º lugar: " + musicas[i] + "\n";

    }

    document.getElementById("resultadoTop3").textContent = resultado;

}
