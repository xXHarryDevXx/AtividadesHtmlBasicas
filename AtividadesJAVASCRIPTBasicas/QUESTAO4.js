const temperatureInput = prompt('Digite a temperatura:');
const targetUnit = prompt('Deseja converter para Celsius ou Fahrenheit? Digite C para Celsius ou F para Fahrenheit:');

const temperature = Number(temperatureInput.replace(',', '.'));
const selectedUnit = targetUnit ? targetUnit.trim().toUpperCase() : '';

if (Number.isNaN(temperature)) {
  alert('Por favor, digite um número válido para a temperatura.');
} else if (selectedUnit === 'C') {
  const celsius = (temperature - 32) * 5 / 9;
  alert(`${temperature.toFixed(2)}°F = ${celsius.toFixed(2)}°C`);
} else if (selectedUnit === 'F') {
  const fahrenheit = (temperature * 9 / 5) + 32;
  alert(`${temperature.toFixed(2)}°C = ${fahrenheit.toFixed(2)}°F`);
} else {
  alert('Por favor, escolha C para Celsius ou F para Fahrenheit.');
}
