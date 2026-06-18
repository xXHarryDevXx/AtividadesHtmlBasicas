const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Digite um número inteiro: ', (answer) => {
  const number = Number(answer.replace(',', '.'));

  if (!Number.isInteger(number) || number < 0) {
    console.log('Por favor, digite um número inteiro maior ou igual a 0.');
    rl.close();
    return;
  }

  let factorial = 1;
  for (let i = 2; i <= number; i += 1) {
    factorial *= i;
  }

  console.log(`Fatorial de ${number} é ${factorial}`);
  rl.close();
});