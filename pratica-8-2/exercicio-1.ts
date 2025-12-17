import readlinesync = require("readline-sync");

let cores: string[] = [];

for (let i: number = 0; i < 5; i++) {
  let cor: string = readlinesync.question("Digite uma cor: ");
  cores.push(cor);
}

console.log("\nCores adicionadas:");
for (let cor of cores) {
  console.log(cor);
}

cores.sort();

console.log("\nCores em ordem crescente:");
for (let cor of cores) {
  console.log(cor);
}