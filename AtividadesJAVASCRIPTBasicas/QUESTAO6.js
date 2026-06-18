const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Digite um número n: ', (answer) => {
  const n = Number(answer.replace(',', '.'));

  if (!Number.isInteger(n) || n < 1) {
    console.log('Por favor, digite um número inteiro maior ou igual a 1.');
    rl.close();
    return;
  }

  const primes = [];

  for (let number = 2; number <= n; number += 1) {
    let isPrime = true;

    for (let divisor = 2; divisor <= Math.sqrt(number); divisor += 1) {
      if (number % divisor === 0) {
        isPrime = false;
        break;
      }
    }

    if (isPrime) {
      primes.push(number);
    }
  }

  console.log(`Números primos entre 1 e ${n}: ${primes.join(', ')}`);
  rl.close();
});