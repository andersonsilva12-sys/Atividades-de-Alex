
/* Questão 01 - Calcular a média de um aluno com 5 notas */
/*
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let soma = 0;

function pedirNota(i) {
    rl.question(`Digite a ${i}ª nota: `, (resposta) => {

        let numero = Number(resposta);

        soma += numero;

        if (i < 5) {
            pedirNota(i + 1);
        } else {
            let media = soma / 5;

            console.log("Média do aluno:", media);

            rl.close();
        }
    });
}

pedirNota(1);
*/


/* Questão 02 - Mostrar a tabuada de um número */
/*
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Digite um número inteiro: ", (resposta) => {

    let numero = Number(resposta);

    for (let i = 1; i <= 10; i++) {
        console.log(`${numero} x ${i} = ${numero * i}`);
    }

    rl.close();
});
*/


/* Questão 03 - Identificar a maior nota de um aluno */
/*
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let contador = 1;
let maiorNota;

function pedirNota() {
    rl.question(`Digite a ${contador}ª nota: `, (resposta) => {

        let nota = Number(resposta);

        if (contador === 1) {
            maiorNota = nota;
        } else if (nota > maiorNota) {
            maiorNota = nota;
        }

        contador++;

        if (contador <= 5) {
            pedirNota();
        } else {
            console.log("A maior nota foi:", maiorNota);

            rl.close();
        }
    });
}

pedirNota();
*/


/* Questão 04 - Identificar a menor nota de um aluno */
/*
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let contador = 1;
let menorNota;

function pedirNota() {
    rl.question(`Digite a ${contador}ª nota: `, (resposta) => {

        let nota = Number(resposta);

        if (contador === 1) {
            menorNota = nota;
        } else if (nota < menorNota) {
            menorNota = nota;
        }

        contador++;

        if (contador <= 5) {
            pedirNota();
        } else {
            console.log("A menor nota foi:", menorNota);

            rl.close();
        }
    });
}

pedirNota();
*/


/* Questão 05 - Média desconsiderando a maior e a menor nota */
/*
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let contador = 1;
let soma = 0;
let maiorNota;
let menorNota;

function pedirNota() {
    rl.question(`Digite a ${contador}ª nota: `, (resposta) => {

        let nota = Number(resposta);

        soma += nota;

        if (contador === 1) {
            maiorNota = nota;
            menorNota = nota;
        } else {
            if (nota > maiorNota) {
                maiorNota = nota;
            }

            if (nota < menorNota) {
                menorNota = nota;
            }
        }

        contador++;

        if (contador <= 5) {
            pedirNota();
        } else {
            let media = (soma - maiorNota - menorNota) / 3;

            console.log("Maior nota:", maiorNota);
            console.log("Menor nota:", menorNota);
            console.log("Média das três notas restantes:", media);

            rl.close();
        }
    });
}

pedirNota();
*/


/* Questão 06 - Contar a quantidade de notas aprovadas */
/*
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let contador = 1;
let aprovadas = 0;

function pedirNota() {
    rl.question(`Digite a ${contador}ª nota: `, (resposta) => {

        let nota = Number(resposta);

        if (nota >= 70) {
            aprovadas++;
        }

        contador++;

        if (contador <= 5) {
            pedirNota();
        } else {
            console.log("Quantidade de notas aprovadas:", aprovadas);

            rl.close();
        }
    });
}

pedirNota();
*/


/* Questão 07 - Realizar uma contagem regressiva */
/*
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Digite um número inteiro positivo: ", (resposta) => {

    let numero = Number(resposta);

    if (Number.isInteger(numero) && numero > 0) {
        for (let i = numero; i >= 1; i--) {
            console.log(i);
        }
    } else {
        console.log("Digite um número inteiro positivo válido.");
    }

    rl.close();
});
*/


/* Questão 08 - Compra de produtos com desconto */
/*
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let contador = 1;
let total = 0;

function pedirPreco() {
    rl.question(`Digite o preço do ${contador}º produto: R$ `, (resposta) => {

        let preco = Number(resposta);

        total += preco;

        contador++;

        if (contador <= 5) {
            pedirPreco();
        } else {
            let desconto = 0;

            if (total > 500) {
                desconto = total * 0.05;
            }

            let valorFinal = total - desconto;

            console.log("Valor total da compra: R$", total.toFixed(2));
            console.log("Desconto concedido: R$", desconto.toFixed(2));
            console.log("Valor final a pagar: R$", valorFinal.toFixed(2));

            rl.close();
        }
    });
}

pedirPreco();
*/


/* Questão 09 - Estatísticas de dez números inteiros */
/*
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let contador = 1;
let positivos = 0;
let negativos = 0;
let zeros = 0;

function pedirNumero() {
    rl.question(`Digite o ${contador}º número inteiro: `, (resposta) => {

        let numero = Number(resposta);

        if (!Number.isInteger(numero)) {
            console.log("Digite um número inteiro válido.");
            pedirNumero();
            return;
        }

        if (numero > 0) {
            positivos++;
        } else if (numero < 0) {
            negativos++;
        } else {
            zeros++;
        }

        contador++;

        if (contador <= 10) {
            pedirNumero();
        } else {
            console.log("Quantidade de números positivos:", positivos);
            console.log("Quantidade de números negativos:", negativos);
            console.log("Quantidade de zeros:", zeros);

            rl.close();
        }
    });
}

pedirNumero();
*/


/* Questão 10 - Calcular a média de um aluno com pontuação extra */

const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let contador = 1;
let soma = 0;

function pedirNota() {
    rl.question(`Digite a ${contador}ª nota: `, (resposta) => {

        let nota = Number(resposta);

        // Acrescenta 10 pontos se a nota for maior ou igual a 70
        if (nota >= 70) {
            nota += 10;
        }

        soma += nota;

        contador++;

        if (contador <= 5) {
            pedirNota();
        } else {
            let media = soma / 5;

            console.log("Média do aluno com pontuação extra:", media);

            rl.close();
        }
    });
}

pedirNota();
