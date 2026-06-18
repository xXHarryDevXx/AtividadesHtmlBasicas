let maiores = 0;
let menores = 0;

while (true) {
  const nome = prompt('Digite o nome da pessoa (ou "sair" para encerrar):');

  if (nome === null) {
    alert('Entrada cancelada. O programa será encerrado.');
    break;
  }

  const nomeTrim = nome.trim();
  if (nomeTrim.toLowerCase() === 'sair') {
    break;
  }

  if (nomeTrim === '') {
    alert('Nome inválido. Por favor, digite um nome ou "sair" para encerrar.');
    continue;
  }

  const idadeTexto = prompt(`Digite a idade de ${nomeTrim}:`);

  if (idadeTexto === null) {
    alert('Entrada cancelada. O programa será encerrado.');
    break;
  }

  const idade = parseInt(idadeTexto.replace(',', '.'), 10);

  if (Number.isNaN(idade) || idade < 0) {
    alert('Idade inválida. Por favor, digite um número inteiro maior ou igual a zero.');
    continue;
  }

  if (idade >= 18) {
    maiores += 1;
  } else {
    menores += 1;
  }
}

const mensagem = `Pessoas maiores de idade (>= 18): ${maiores}\nPessoas menores de idade (< 18): ${menores}`;

alert(mensagem);
console.log(mensagem);
