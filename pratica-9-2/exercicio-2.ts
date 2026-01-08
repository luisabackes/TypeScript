/*Escreva um programa contendo uma Collection Stack (Pilha) de Objetos string, 
para organizar a retirada de livros de uma pilha. O programa deverá ter um Menu que aceitará as opções 0, 1, 2 e 3:
1: Adicionar um novo livro na pilha. Deve solicitar o nome do livro.
2: Listar todos os livros da Pilha
3: Retirar um livro da pilha 
0: O programa deve ser finalizado. 
Caso a pilha esteja vazia, ao tentar retirar um livro da pilha, o programa deverá informar que a pilha está vazia.*/

import promptSync from "prompt-sync";
import { Stack } from "./Stack";

const prompt = promptSync();
const pilha = new Stack<string>();

let opcao: number;

console.log("\nMenu:");

do {
  console.log("\n*****************************************************");
  console.log("1 - Adicionar Livro na pilha");
  console.log("2 - Listar todos os Livros");
  console.log("3 - Retirar Livro da pilha");
  console.log("0 - Sair");
  console.log("*****************************************************");

  opcao = Number(prompt("Entre com a opção desejada: "));

  switch (opcao) {

    case 1:
      const livro = prompt("Digite o nome: ");
      pilha.push(livro);

      console.log("\nPilha:");
      pilha.printStack();
      console.log("\nLivro adicionado!");
      break;

    case 2:
      if (pilha.isEmpty()) {
        console.log("\nA pilha está vazia!");
      } else {
        console.log("\nLista de Livros na Pilha:");
        pilha.printStack();
      }
      break;

    case 3:
      const removido = pilha.pop();

      if (removido !== undefined) {
        console.log("\nPilha:");
        pilha.printStack();
        console.log("\nUm Livro foi retirado da pilha!");
      }
      break;

    case 0:
      console.log("\nPrograma Finalizado!");
      break;

    default:
      console.log("\nOpção inválida!");
  }

} while (opcao !== 0);
