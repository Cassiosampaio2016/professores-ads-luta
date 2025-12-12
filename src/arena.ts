import { Professor } from "./professor";
export class Arena {
  lutar(a: Professor, b: Professor): Professor {
    a.restaurarVida();
    b.restaurarVida();

    console.log(`\n LUTA: ${a.nome} VS ${b.nome}`);
    console.log("--------------------------------------");

    let atacante = a;
    let defensor = b;

    while (a.vida > 0 && b.vida > 0) {

      if (defensor.esquivou()) {
        console.log(` ${defensor.nome} ESQUIVOU do ataque de ${atacante.nome}!`);
      } else {
        let dano = atacante.calcularDano(defensor);
        defensor.vida -= dano;
        console.log(` ${atacante.nome} causou ${dano} em ${defensor.nome}`);
        console.log(` Vida de ${defensor.nome}: ${defensor.vida}`);
      }

      if (defensor.vida <= 0) break;

      console.log("🔄 CONTRA-ATAQUE!");

      [atacante, defensor] = [defensor, atacante];
    }

    let vencedor = a.vida > 0 ? a : b;

    console.log(` VENCEDOR: ${vencedor.nome}`);
    console.log("--------------------------------------");

    return vencedor;
  }
}