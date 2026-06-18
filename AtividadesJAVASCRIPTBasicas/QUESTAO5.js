const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Digite um número inteiro: ', (answer) => {
  const number = Number(answer.replace(',', '.'));

  if (!Number.isInteger(number)) {
    console.log('Por favor, digite um número inteiro válido.');
    rl.close();
    return;
  }

  if (number <= 1) {
    console.log(`${number} não é primo.`);
    rl.close();
    return;
  }

  let isPrime = true;
  for (let i = 2; i <= Math.sqrt(number); i += 1) {
    if (number % i === 0) {
      isPrime = false;
      break;
    }
  }

  if (isPrime) {
    console.log(`${number} é primo.`);
  } else {
    console.log(`${number} não é primo.`);
  }

  rl.close();
});