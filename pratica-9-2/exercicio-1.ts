/*Escreva um programa contendo uma Collection Queue (Fila) de Objetos do tipo string,
para organizar uma fila por ordem de chegada dos Clientes de um Banco. O programa deverá ter um Menu que aceitará as opções 0, 1, 2 e 3:
1: Adicionar um novo Cliente na fila. Deve solicitar o nome do Cliente.
2: Listar todos os Clientes na fila
3: Chamar (retirar) uma pessoa da fila 
0: O programa deve ser finalizado. 
Caso a fila esteja vazia, o programa deverá informar que a fila está vazia ao tentar retirar (chamar) um cliente da fila.
*/

import promptSync from "prompt-sync";
import { Queue } from "./Queue";

const prompt = promptSync();
const fila = new Queue<string>();

let opcao: number;

console.log("\nMenu:");

do {
  console.log("\n*****************************************************");
  console.log("1 - Adicionar Cliente na Fila");
  console.log("2 - Listar todos os Clientes");
  console.log("3 - Retirar Cliente da Fila");
  console.log("0 - Sair");
  console.log("*****************************************************");

  opcao = Number(prompt("Entre com a opção desejada: "));

  switch (opcao) {

    case 1:
      const nome = prompt("Digite o nome: ");
      fila.enqueue(nome);

      console.log("\nFila:");
      fila.printQueue();
      console.log("\nCliente Adicionado!");
      break;

    case 2:
      if (fila.isEmpty()) {
        console.log("\nA fila está vazia!");
      } else {
        console.log("\nLista de Clientes na Fila:");
        fila.printQueue();
      }
      break;

    case 3:
      const cliente = fila.dequeue();

      if (cliente !== undefined) {
        console.log("\nFila:");
        fila.printQueue();
        console.log("\nO Cliente foi Chamado!");
      }
      break;

    case 0:
      console.log("\nPrograma Finalizado!");
      break;

    default:
      console.log("\nOpção inválida!");
  }

} while (opcao !== 0);
