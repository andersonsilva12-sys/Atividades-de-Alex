
let questaoAtual = 1;

function selecionarQuestao(numero) {
    questaoAtual = numero;

    const questao = questoes[numero];

    document.getElementById("numero").textContent =
        `QUESTÃO 0${numero}`;

    document.getElementById("titulo").textContent =
        questao.titulo;

    document.getElementById("descricao").textContent =
        questao.descricao;

    document.getElementById("dica").textContent =
        questao.dica;
}

function iniciarQuestao() {

    // QUESTÃO 01 - CADASTRO DE NOMES
    if (questaoAtual === 1) {

        let nomes = [];

        for (let i = 0; i < 5; i++) {
            let nome = prompt(`Digite o ${i + 1}º nome:`);

            nomes.push(nome);
        }

        alert(
            `Primeiro nome: ${nomes[0]}\n` +
            `Último nome: ${nomes[nomes.length - 1]}`
        );
    }

    // QUESTÃO 02 - MAIOR NOTA
    else if (questaoAtual === 2) {

        let notas = [];

        for (let i = 0; i < 5; i++) {
            let nota = Number(prompt(`Digite a ${i + 1}ª nota:`));

            notas.push(nota);
        }

        let maiorNota = notas[0];

        for (let i = 1; i < notas.length; i++) {

            if (notas[i] > maiorNota) {
                maiorNota = notas[i];
            }

        }

        alert(`A maior nota digitada foi: ${maiorNota}`);
    }
}
