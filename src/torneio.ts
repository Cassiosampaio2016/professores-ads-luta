import { Professor } from "./professor.js";
import { Arena } from "./arena.js";
class Torneio {
  professores: Professor[];
  arena: Arena;

  constructor(professores: Professor[]) {
    this.professores = professores;
    this.arena = new Arena();
  }

  iniciar() {
    console.log("\n🏁 INICIANDO TORNEIO ENTRE PROFESSORES!");
    console.log("========================================");

    for (let i = 0; i < this.professores.length; i++) {
      for (let j = i + 1; j < this.professores.length; j++) {
        this.arena.lutar(this.professores[i], this.professores[j]);
      }
    }

    console.log("🎉 FIM DO TORNEIO!");
  }
}

// ======================
//    INSTÂNCIAS DOS PROFESSORES
// ======================

const listaProfessores = [
  new Professor("Maycol", 100, 33, 19, 20),
  new Professor("Maylon", 100, 35, 17, 11),
  new Professor("Sekef", 100, 32, 25, 12),
  new Professor("Ialem", 100, 37, 25, 13),
  new Professor("Givago", 100, 30, 20, 13),
  new Professor("Vasconcelos", 100, 35, 20, 17),
  new Professor("Jefersson", 100, 30, 40, 10)
];

// ======================
//     INICIAR TORNEIO
// ======================
const torneio = new Torneio(listaProfessores);
torneio.iniciar();