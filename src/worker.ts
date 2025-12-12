interface GolpeInfo {
  atacante: {
    nome: string;
    forca: number;
    velocidade: number;
  };
  defensor: {
    nome: string;
    defesa: number;
    velocidade: number;
  };
}

self.onmessage = (event: MessageEvent<GolpeInfo>) => {
  const { atacante, defensor } = event.data;

  // chance de esquiva (baseada em velocidade)
  let chanceEsquiva = defensor.velocidade * 0.5;
  let esquivou = Math.random() * 100 < chanceEsquiva;

  if (esquivou) {
    postMessage({
      atacante: atacante.nome,
      defensor: defensor.nome,
      dano: 0,
      esquiva: true,
      critico: false
    });
    return;
  }

  // dano base
  let dano = atacante.forca + Math.floor(Math.random() * atacante.velocidade);

  // chance de crítico
  let critico = Math.random() < 0.15; // 15%
  if (critico) dano *= 2;

  // reduz pela defesa
  dano -= defensor.defesa;
  if (dano < 1) dano = 1;

  postMessage({
    atacante: atacante.nome,
    defensor: defensor.nome,
    dano,
    esquiva: false,
    critico
  });
};
