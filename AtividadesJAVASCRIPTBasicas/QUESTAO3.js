const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Digite a temperatura em Fahrenheit: ', (answer) => {
  const fahrenheit = Number(answer.replace(',', '.'));

  if (Number.isNaN(fahrenheit)) {
    console.log('Por favor, digite um número válido.');
  } else {
    const celsius = (fahrenheit - 32) * 5 / 9;
    console.log(`${fahrenheit.toFixed(2)}°F = ${celsius.toFixed(2)}°C`);
  }

  rl.close();
});