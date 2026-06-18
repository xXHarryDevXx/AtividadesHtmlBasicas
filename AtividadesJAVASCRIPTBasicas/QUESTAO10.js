let soma = 0;
let quantidade = 0;
let menor = null;

while (true) {
  const entrada = prompt('Digite um número inteiro (0 para encerrar):');

  if (entrada === null) {
    alert('Entrada cancelada. O programa será encerrado.');
    break;
  }

  const numero = parseInt(entrada.replace(',', '.'), 10);

  if (Number.isNaN(numero)) {
    alert('Valor inválido. Digite um número inteiro.');
    continue;
  }

  if (numero === 0) {
    break;
  }

  soma += numero;
  quantidade += 1;

  if (menor === null || numero < menor) {
    menor = numero;
  }
}

if (quantidade === 0) {
  const mensagem = 'Nenhum número válido foi digitado.';
  alert(mensagem);
  console.log(mensagem);
} else {
  const media = soma / quantidade;
  const mensagem = `Soma dos números: ${soma}\nMédia dos números: ${media}\nMenor número digitado: ${menor}`;
  alert(mensagem);
  console.log(mensagem);
}
