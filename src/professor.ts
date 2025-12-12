export class Professor {
  constructor(
    public nome: string,
    public vidaMax: number,
    public forca: number,
    public velocidade: number,
    public defesa: number
  ) {
    this.vida = vidaMax;
  };

  vida: number;

  restaurarVida() {
    this.vida = this.vidaMax;
  };

  calcularDano(alvo: Professor): number {
  // DANO BASE 
  let base = this.forca - alvo.defesa * 0.2;

  // Variação garantida alta
  let variacao = Math.random() * (10 + this.velocidade * 0.5);

  let dano = base + variacao;

  // CRÍTICO (muito forte)
  //gera numero de 0 a 1
  if (Math.random() < 0.9) {
    console.log(` ATAQUE CRÍTICO de ${this.nome}!!!`);
    dano *= 1.2;  
  };

  dano = Math.floor(dano);

  return Math.max(20, dano);
}
esquivou(): boolean {
  return Math.random() < this.velocidade * 0.01;
}

}
