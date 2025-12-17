import readlineSync = require("readline-sync");

let numeros: number[] = [2, 5, 1, 3, 4, 9, 7, 8, 10, 6];

let numProcurado: number = readlineSync.questionInt("Digite o número que você deseja encontrar: ");

let indice = numeros.indexOf(numProcurado);

if (indice !== -1) {
  console.log(`\nO número ${numProcurado} está localizado na posição: ${indice}`);
} else {
  console.log(`\nO número ${numProcurado} não foi encontrado!`);
}