const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Digite a temperatura em Celsius: ', (answer) => {
  const celsius = Number(answer.replace(',', '.'));

  if (Number.isNaN(celsius)) {
    console.log('Por favor, digite um número válido.');
  } else {
    const fahrenheit = (celsius * 9 / 5) + 32;
    console.log(`${celsius}°C = ${fahrenheit.toFixed(2)}°F`);
  }

  rl.close();
});