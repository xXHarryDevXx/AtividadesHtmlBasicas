const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question('Digite a base do triângulo: ', (baseResposta) => {
  rl.question('Digite a altura do triângulo: ', (alturaResposta) => {
    const base = parseFloat(baseResposta.replace(',', '.'));
    const altura = parseFloat(alturaResposta.replace(',', '.'));

    if (isNaN(base) || isNaN(altura)) {
      console.log('Valor inválido. Insira números para base e altura.');
    } else {
      const area = (base * altura) / 2;
      console.log(`A área do triângulo é: ${area}`);
    }

    rl.close();
  });
});
