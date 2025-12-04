import readlineSync = require("readline-sync");

let numeros: Set<number> = new Set<number>();

console.log("Digite 10 numeros inteiros (não repetidos):");

for (let i = 0; i < 10; i++) {
  let num = readlineSync.questionInt(`Digite o ${i + 1}º numero: `);
  numeros.add(num);
}

let listaOrdenada = Array.from(numeros);

listaOrdenada.sort((a, b) => a - b);

console.log("\nListar dados do Set:");
for (let valor of listaOrdenada) {
  console.log(valor);
}