const prompt = require('prompt-sync')();

// Solicita um número inteiro ao usuário
let numero = parseInt(prompt("Digite um número inteiro: "));

// Verifica se o número é par ou impar
if (numero % 2 === 0) {
    console.log(numero + " é um número PAR");
} else {
    console.log(numero + " é um número ÍMPAR");
}
